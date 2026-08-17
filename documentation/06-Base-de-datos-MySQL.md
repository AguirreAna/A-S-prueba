# 06 — Base de Datos Relacional (MySQL / Sequelize)

El modelo relacional está normalizado en 3ra Forma Normal (3NF) y garantiza la integridad de datos a través de claves foráneas y restricciones de unicidad.

## Diagrama Entidad-Relación (ERD)

```mermaid
erDiagram
    USUARIOS ||--o| ASISTENTES : "tiene (1:1)"
    USUARIOS ||--o| FAMILIARES : "tiene (1:1)"
    USUARIOS ||--o{ NOTIFICACIONES : "recibe (1:N)"
    
    ASISTENTES ||--o{ ASISTENTE_ESPECIALIZACIONES : "posee (1:N)"
    ESPECIALIZACIONES ||--o{ ASISTENTE_ESPECIALIZACIONES : "asignada a (1:N)"
    
    ASISTENTES ||--o{ DISPONIBILIDADES : "configura (1:N)"
    
    FAMILIARES ||--o{ SERVICIOS : "solicita (1:N)"
    ASISTENTES ||--o{ SERVICIOS : "atiende (1:N)"
    
    SERVICIOS ||--o| VALORACIONES : "genera (1:0..1)"
    FAMILIARES ||--o{ VALORACIONES : "emite (1:N)"
    ASISTENTES ||--o{ VALORACIONES : "recibe (1:N)"

    USUARIOS ||--o{ CONVERSACIONES : "participa (N:M)"
    CONVERSACIONES ||--o{ MENSAJES : "contiene (1:N)"

    USUARIOS {
        int id PK
        string nombre
        string apellido
        string email UK
        string password
        enum rol "asistente, familiar, admin"
        boolean activo
        datetime createdAt
        datetime updatedAt
    }

    ASISTENTES {
        int id PK
        int usuario_id FK
        string telefono
        string descripcion
        text biografia
        string foto
        string cv
        text experiencia
        int anios_experiencia
        text servicios_ofrecidos
        decimal tarifa_hora
        boolean disponible
        decimal valoracion_promedio
        int total_valoraciones
    }

    FAMILIARES {
        int id PK
        int usuario_id FK
        string telefono
        string direccion
        string foto
        text notas_medicas_familiar
    }

    ESPECIALIZACIONES {
        int id PK
        string nombre UK
        string descripcion
        string icono
    }

    DISPONIBILIDADES {
        int id PK
        int asistente_id FK
        int dia_semana "0 a 6"
        string hora_inicio
        string hora_fin
        boolean activo
    }

    SERVICIOS {
        int id PK
        int familiar_id FK
        int asistente_id FK
        date fecha
        string hora
        int duracion_horas
        enum estado "pendiente, aceptado, rechazado, en_curso, finalizado, cancelado"
        text descripcion
        string direccion
        decimal precio_total
        text notas_asistente
    }

    VALORACIONES {
        int id PK
        int servicio_id FK, UK
        int familiar_id FK
        int asistente_id FK
        int puntuacion "1 a 5"
        text comentario
        datetime createdAt
    }
```
