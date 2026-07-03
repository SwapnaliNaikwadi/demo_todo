package db

import org.jetbrains.exposed.dao.id.IntIdTable

object Todos : IntIdTable() {

    val title = varchar("title",255)
    val completed = bool("completed").default(false)

}