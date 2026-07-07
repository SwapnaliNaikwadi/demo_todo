package repository

import db.Todos
import models.Todo
import org.jetbrains.exposed.sql.insert
import org.jetbrains.exposed.sql.SortOrder
import org.jetbrains.exposed.sql.selectAll
import org.jetbrains.exposed.sql.transactions.transaction
import org.jetbrains.exposed.sql.update
import org.jetbrains.exposed.sql.deleteWhere
import org.jetbrains.exposed.sql.SqlExpressionBuilder.eq

class TodoRepository {

    fun getAll(): List<Todo> = transaction {

        Todos.selectAll()
            .orderBy(Todos.id, SortOrder.DESC)
            .map {

            Todo(
                it[Todos.id].value,
                it[Todos.title],
                it[Todos.completed]
            )

        }

    }

    fun add(todo: Todo): Int = transaction {

        Todos.insert {

            it[title]=todo.title
            it[completed]=todo.completed

        } get Todos.id

    }.value

    fun update(id: Int, todo: Todo) = transaction {

        Todos.update({ Todos.id eq id }) {
            it[title] = todo.title
            it[completed] = todo.completed
        }

    }

    fun delete(id: Int): Int = transaction {

        Todos.deleteWhere {
            Todos.id eq id
        }

    }

}