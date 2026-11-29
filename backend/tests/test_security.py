"""Segurança e vazamento de dados: TS-01 (rotas protegidas) e TS-04 (campos sensíveis)."""

import re
import uuid

import pytest
from fastapi import APIRouter, FastAPI
from fastapi.routing import APIRoute, iter_route_contexts
from fastapi.testclient import TestClient

from app.main import app, create_app
from tests.conftest import find_sensitive_keys

# Única fonte de verdade das rotas públicas (Arquitetura, Quadro 6; Visão, Quadro 8).
PUBLIC_ROUTES = {
    ("POST", "/api/auth/cadastro"),
    ("POST", "/api/auth/login"),
    ("GET", "/api/health"),
    ("GET", "/api/terms"),
}

CHECKIN = {"p1": 2, "p2": 3, "p3": 1, "p4": 0, "p5": False}


def _api_routes(target_app: FastAPI = app) -> set[tuple[str, str]]:
    """Coleta (MÉTODO, caminho) de todas as APIRoute de `target_app.routes` (Quadro 26).

    Inclui as rotas fora do OpenAPI (`include_in_schema=False`). Desde o FastAPI 0.143,
    `app.routes` guarda cada router incluído sem achatar suas rotas, então um filtro
    direto por `APIRoute` não acharia nenhuma; `iter_route_contexts` (o mesmo caminho
    que o FastAPI usa para gerar o OpenAPI) as percorre já com o prefixo `/api`. Se uma
    atualização mudar essa função, `test_ts01_there_are_protected_routes_to_check` e o
    teste de controle falham, em vez de o TS-01 passar sem verificar nada.

    Só `APIRoute` entra: as rotas da documentação (`/openapi.json`, `/docs`, `/redoc`)
    são do Starlette e não fazem parte da API; a API não tem `Mount` nem WebSocket.
    """
    return {
        (method.upper(), route_context.path)
        for route_context in iter_route_contexts(target_app.routes)
        if isinstance(route_context.original_route, APIRoute)
        for method in route_context.methods
    }


def _protected_routes(target_app: FastAPI = app) -> list[tuple[str, str]]:
    return sorted(_api_routes(target_app) - PUBLIC_ROUTES)


def _concrete(path: str) -> str:
    return re.sub(r"\{[^}]+\}", str(uuid.uuid4()), path)


def _assert_route_requires_authentication(client: TestClient, method: str, path: str) -> None:
    # Sem corpo e sem token: a autenticação deve vir antes da validação (401, não 422).
    response = client.request(method, _concrete(path))
    assert response.status_code == 401, f"{method} {path} respondeu {response.status_code}"
    assert response.json() == {"detail": "Not authenticated"}


def _assert_all_protected_routes_require_authentication(
    client: TestClient, target_app: FastAPI
) -> None:
    for method, path in _protected_routes(target_app):
        _assert_route_requires_authentication(client, method, path)


def test_ts01_public_list_matches_existing_routes():
    existing = _api_routes()
    assert existing >= PUBLIC_ROUTES, "Rota pública listada no teste não existe mais"


def test_ts01_there_are_protected_routes_to_check():
    assert len(_protected_routes()) >= 4


@pytest.mark.parametrize(("method", "path"), _protected_routes())
def test_ts01_protected_routes_require_authentication(client, method, path):
    _assert_route_requires_authentication(client, method, path)


@pytest.mark.parametrize(("method", "path"), _protected_routes())
def test_ts01_protected_routes_reject_malformed_token(client, method, path):
    response = client.request(
        method, _concrete(path), headers={"Authorization": "Bearer nao-e-um-jwt"}
    )
    assert response.status_code == 401


def test_ts01_control_unprotected_hidden_route_fails_verification():
    probe_app = create_app()
    hidden_router = APIRouter(prefix="/api")

    @hidden_router.get("/_rota-oculta-sem-auth", include_in_schema=False)
    def hidden_unprotected_route() -> dict[str, bool]:
        return {"ok": True}

    probe_app.include_router(hidden_router)

    assert "/api/_rota-oculta-sem-auth" not in probe_app.openapi()["paths"]
    assert ("GET", "/api/_rota-oculta-sem-auth") in _protected_routes(probe_app)

    with (
        TestClient(probe_app) as probe_client,
        pytest.raises(AssertionError, match=r"GET /api/_rota-oculta-sem-auth respondeu 200"),
    ):
        _assert_all_protected_routes_require_authentication(probe_client, probe_app)


def test_ts04_helper_detects_sensitive_keys_at_any_level():
    payload = {"a": [{"b": {"Password_Hash": "x"}}], "senha": "y", "ok": 1}
    assert set(find_sensitive_keys(payload)) == {"$.senha", "$.a[0].b.Password_Hash"}
    assert find_sensitive_keys({"id": 1, "email": "a@b.c", "created_at": "x"}) == []


def test_ts04_me_returns_only_public_fields(client, auth_headers):
    body = client.get("/api/me", headers=auth_headers).json()
    assert set(body) == {"id", "email", "criado_em"}


def test_ts04_all_endpoints_responses_have_no_sensitive_fields(client, registered_user):
    """Percorre o contrato; o `client` da suíte já varre cada resposta JSON recebida."""
    assert client.get("/api/health").status_code == 200
    assert client.get("/api/terms").status_code == 200
    login = client.post("/api/auth/login", json=registered_user)
    assert login.status_code == 200
    headers = {"Authorization": f"Bearer {login.json()['access_token']}"}
    assert client.get("/api/me", headers=headers).status_code == 200
    created = client.post("/api/checkins", json=CHECKIN, headers=headers)
    assert created.status_code == 201
    assert client.post("/api/checkins", json=CHECKIN, headers=headers).status_code == 409
    history = client.get("/api/checkins", headers=headers)
    assert history.status_code == 200
    assert len(history.json()) == 1
    assert client.get("/api/checkins/hoje", headers=headers).status_code == 200
    checkin_id = history.json()[0]["id"]
    assert client.get(f"/api/checkins/{checkin_id}", headers=headers).status_code == 200
    assert client.get(f"/api/checkins/{uuid.uuid4()}", headers=headers).status_code == 404
    avaliacao = client.post(
        "/api/avaliacoes",
        json={"phq9": [0] * 9, "gad7": [0] * 7},
        headers=headers,
    )
    assert avaliacao.status_code == 201
    assert client.post("/api/auth/logout", headers=headers).status_code == 204
    assert client.get("/api/me", headers=headers).status_code == 401


@pytest.mark.parametrize(
    ("path", "payload", "status_code"),
    [
        ("cadastro", {"email": "invalido", "senha": "segredo-ts04"}, 422),
        (
            "cadastro",
            {
                "email": "a@example.com",
                "senha": "curta",
                "aceite_termos": True,
                "maior_de_idade": True,
            },
            422,
        ),
        (
            "cadastro",
            {
                "email": "a@example.com",
                "senha": "z" * 129,
                "aceite_termos": True,
                "maior_de_idade": True,
            },
            422,
        ),
        ("login", {"email": "a@example.com"}, 422),
        ("login", {"email": "invalido", "senha": "segredo-ts04"}, 422),
        ("login", {"email": "a@example.com", "senha": "segredo-ts04"}, 401),
    ],
)
def test_ts04_error_responses_do_not_echo_the_password(client, path, payload, status_code):
    response = client.post(f"/api/auth/{path}", json=payload)
    assert response.status_code == status_code
    if "senha" in payload:
        assert payload["senha"] not in response.text
    if status_code == 422:
        details = response.json()["detail"]
        assert details
        assert all(set(error) == {"type", "loc", "msg"} for error in details)
