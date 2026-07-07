
package routes

import io.ktor.http.HttpStatusCode
import io.ktor.server.application.call
import io.ktor.server.request.receive
import io.ktor.server.response.respond
import io.ktor.server.routing.Route
import io.ktor.server.routing.get
import io.ktor.server.routing.post
import io.ktor.server.routing.route
import models.Todo
import repository.TodoRepository
import io.ktor.server.routing.put
import io.ktor.server.routing.delete

fun Route.todoRoutes() {

    val repo = TodoRepository()

    route("/todos") {

        get {
            call.respond(repo.getAll())
        }

        post {
            val todo = call.receive<Todo>()
            repo.add(todo)
            call.respond(HttpStatusCode.Created)
        }

        put("/{id}") {
            val id = call.parameters["id"]!!.toInt()
            val todo = call.receive<Todo>()
            repo.update(id, todo)
            call.respond(HttpStatusCode.OK)
        }

        delete("/{id}") {
            try {
                val id = call.parameters["id"]!!.toInt()
                repo.delete(id)
                call.respond(HttpStatusCode.OK)
            } catch (e: Exception) {
                e.printStackTrace()
                call.respond(HttpStatusCode.InternalServerError)
            }
        }

    }
}