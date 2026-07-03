package org.example

import db.DatabaseFactory
import io.ktor.serialization.kotlinx.json.json
import io.ktor.server.application.install
import io.ktor.server.engine.embeddedServer
import io.ktor.server.netty.Netty
import io.ktor.server.plugins.contentnegotiation.ContentNegotiation
import io.ktor.server.routing.routing
import routes.todoRoutes
import io.ktor.http.HttpHeaders
import io.ktor.http.HttpMethod
import io.ktor.server.plugins.cors.routing.CORS

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
fun main() {

    DatabaseFactory.init()

    embeddedServer(Netty, port = 8080) {


        install(CORS) {
            anyHost() // For development only

            allowMethod(HttpMethod.Get)
            allowMethod(HttpMethod.Post)
            allowMethod(HttpMethod.Put)

            allowHeader(HttpHeaders.ContentType)
        }

        install(ContentNegotiation) {

            json()

        }

        routing {

            todoRoutes()

        }

    }.start(wait=true)

}