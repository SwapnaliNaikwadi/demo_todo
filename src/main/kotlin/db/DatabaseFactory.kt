package db

import org.jetbrains.exposed.sql.Database
import org.jetbrains.exposed.sql.transactions.transaction

object DatabaseFactory {

    fun init() {
        Database.connect(
            url = "jdbc:mysql://localhost:3306/todo_db",
            driver = "com.mysql.cj.jdbc.Driver",
            user = "root",
            password = "admin@123"
        )

        transaction {
            exec("SELECT 1")
            println("✅ Connected to MySQL!")
        }
    }
}