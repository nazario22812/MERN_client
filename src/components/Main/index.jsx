import styles from "./styles.module.css"
import { useState } from "react"
import axios from "axios"
import Users from "./Users"

const Main = () => {
    const [dane, ustawDane] = useState([])
    const [zalogowanyUser, setZalogowanyUser] = useState(null)
    const [komunikat, setKomunikat] = useState("")

    const token = localStorage.getItem("token")

    const headersConfig = { 
        'Content-Type': 'application/json', 
        'x-access-token': token
    }

    const handleGetUsers = async (e) => {
        e.preventDefault()
        if (token) {
            try {
                const config = {
                    method: 'get',
                    url: 'http://localhost:8080/api/users',
                    headers: headersConfig
                }
                const { data: res } = await axios(config)
                
                ustawDane(res.data)
                setZalogowanyUser(null)
                setKomunikat(res.message || "Lista użytkowników")
            } catch (error) {
                console.error("Blad GetUsers:", error)
                if (error.response && error.response.status >= 400 && error.response.status <= 500) {
                    localStorage.removeItem("token")
                    window.location.reload()
                }
                
            }
        }
    }

    const handleSzczegoly = async (e) => {
        e.preventDefault()
        if (token) {
            try {
                const config = {
                    method: 'get',
                    url: 'http://localhost:8080/api/users/me', 
                    headers: headersConfig
                }
                const { data: res } = await axios(config)
                
                setZalogowanyUser(res.data)
                ustawDane([]) 
                setKomunikat(res.message || "Sczegóły konta")
            } catch (error) {
                console.error("Blad Szczegoly:", error)
                if (error.response && error.response.status >= 400 && error.response.status <= 500) {
                    localStorage.removeItem("token")
                    window.location.reload()
                }
            }
        }   
    }

    const handleDeleteAccount = async (e) => {
        e.preventDefault()
        const potwierdzenie = window.confirm("Czy na pewno chcesz usunąć swoje konto?")
        
        if (potwierdzenie && token) {
            try {
                const config = {
                    method: 'delete',
                    url: 'http://localhost:8080/api/users/me', 
                    headers: headersConfig
                }
                const { data: res } = await axios(config)
                
                alert(res.message || "Konto zostało usunięte.")
                localStorage.removeItem("token")
                window.location.reload()
            } catch (error) {
                console.error("Blad DeleteAccount:", error)
                alert("Nie udało się usunąć konta.")
                if (error.response && error.response.status >= 400 && error.response.status <= 500) {
                    localStorage.removeItem("token")
                    window.location.reload()
                }
            }
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("token")
        window.location.reload()
    }

    return (
        <div className={styles.main_container}>
            <nav className={styles.navbar}>
                <h1>MySite</h1>
                <button className={styles.white_btn} onClick={handleSzczegoly}>Szczegóły</button>
                <button className={styles.white_btn} onClick={handleGetUsers}>Użytkownicy</button>
                <button className={styles.white_btn} style={{backgroundColor: "#ff4d4d", color: "white"}} onClick={handleDeleteAccount}>Usuń konto</button>
                <button className={styles.white_btn} onClick={handleLogout}>
                    Logout
                </button>
            </nav>

            {komunikat && (
                <h2 style={{ textAlign: "center", marginTop: "20px", color: "#3bb19b" }}>
                    {komunikat}
                </h2>
            )}

            {dane.length > 0 && <Users users={dane} />}

            {zalogowanyUser && (
                <div style={{ textAlign: "center", marginTop: "15px", backgroundColor: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 0 10px rgba(0,0,0,0.1)", maxWidth: "400px", marginLeft: "auto", marginRight: "auto" }}>
                    <p><strong>Imię:</strong> {zalogowanyUser.firstName}</p>
                    <p><strong>Nazwisko:</strong> {zalogowanyUser.lastName}</p>
                    <p><strong>Email:</strong> {zalogowanyUser.email}</p>
                </div>
            )}
        </div>
    )
}

export default Main