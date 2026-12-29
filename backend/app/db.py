import os
from contextlib import contextmanager

import pymysql
from dotenv import load_dotenv

load_dotenv()


@contextmanager
def conexion():
    conn = pymysql.connect(
        host=os.getenv("DB_HOST", "127.0.0.1"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD", ""),
        database=os.getenv("DB_NAME"),
        charset="utf8mb4",
        cursorclass=pymysql.cursors.DictCursor,
    )
    try:
        yield conn
    finally:
        conn.close()


def consultar(sql, parametros=None):
    with conexion() as conn, conn.cursor() as cursor:
        cursor.execute(sql, parametros)
        return cursor.fetchall()
