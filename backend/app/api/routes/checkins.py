import uuid

from fastapi import APIRouter, Query, Response, status

from app.api.deps import CheckinServiceDep, CurrentSession
from app.api.schemas import (
    CheckinCreate,
    CheckinCreatedResponse,
    CheckinItemResponse,
    CheckinTodayResponse,
)
from app.domain.checkin import Checkin
from app.domain.errors import CheckinNotFoundError

router = APIRouter(prefix="/checkins", tags=["checkins"])


@router.post(
    "",
    status_code=status.HTTP_201_CREATED,
    response_model=CheckinCreatedResponse,
    summary="Registrar check-in diário",
    responses={
        status.HTTP_401_UNAUTHORIZED: {"description": "Token ausente, inválido ou revogado"},
        status.HTTP_409_CONFLICT: {"description": "O usuário já fez o check-in de hoje"},
        status.HTTP_422_UNPROCESSABLE_CONTENT: {
            "description": "Resposta fora da faixa ou p5 ausente"
        },
    },
)
def create_checkin(
    payload: CheckinCreate, session: CurrentSession, service: CheckinServiceDep
) -> Checkin:
    return service.create(
        user_id=session.user.id,
        p1=payload.p1,
        p2=payload.p2,
        p3=payload.p3,
        p4=payload.p4,
        p5=payload.p5,
    )


@router.get(
    "",
    response_model=list[CheckinItemResponse],
    summary="Histórico de check-ins do usuário",
    responses={
        status.HTTP_401_UNAUTHORIZED: {"description": "Token ausente, inválido ou revogado"},
    },
)
def list_checkins(
    session: CurrentSession,
    service: CheckinServiceDep,
    limite: int = Query(default=30, ge=1, le=30),
) -> list[Checkin]:
    return service.list(user_id=session.user.id, limit=limite)


# Declarada antes de qualquer rota "/{checkin_id}", para que "hoje" não seja lido como id.
@router.get(
    "/hoje",
    response_model=CheckinTodayResponse,
    summary="Check-in de hoje do usuário",
    responses={
        status.HTTP_401_UNAUTHORIZED: {"description": "Token ausente, inválido ou revogado"},
        # 204 e não 404: "ainda não fez o check-in hoje" é um estado normal, não um erro,
        # e o navegador registraria um 404 no console a cada abertura da Home.
        status.HTTP_204_NO_CONTENT: {"description": "O usuário ainda não fez o check-in de hoje"},
    },
)
def read_today_checkin(session: CurrentSession, service: CheckinServiceDep) -> Checkin | Response:
    try:
        return service.get_today(user_id=session.user.id)
    except CheckinNotFoundError:
        return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.get(
    "/{checkin_id}",
    response_model=CheckinItemResponse,
    summary="Detalhes de um check-in por ID",
    responses={
        status.HTTP_401_UNAUTHORIZED: {"description": "Token ausente, inválido ou revogado"},
        status.HTTP_404_NOT_FOUND: {"description": "Check-in não encontrado"},
    },
)
def read_checkin_by_id(
    checkin_id: uuid.UUID,
    session: CurrentSession,
    service: CheckinServiceDep,
) -> Checkin:
    return service.get_by_id(checkin_id=checkin_id, user_id=session.user.id)
