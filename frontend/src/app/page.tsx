"use client"
import { useEffect, useState } from "react"
import styles from "./page.module.css"
import SphereVideo from "../components/Main/SphereVideo"
import Title from "@/components/Main/Title"
import InputArea from "@/components/Main/InputArea"
import Buttons from "@/components/Main/Buttons"
import { fetchDefaultUser, User } from "@/api/fetchUser"

export default function Home() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDefaultUser().then(u => {
      setUser(u)
      setLoading(false)
    })
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div className={styles.wrapper}>
      <SphereVideo />
      <Title userName={user?.name ?? "Default User"} />
      <InputArea />
      <Buttons />
    </div>
  )
}
