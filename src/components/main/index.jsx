import { Card } from "../cards"
import style from "../main/style.module.css"

export const Main = () => (
    <main class={style.main_products}>
        <h2 class={style.subtitle}>PRODUTOS</h2>
        <ul class={style.container_products}>
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
            <Card />
        </ul>
    </main>
)