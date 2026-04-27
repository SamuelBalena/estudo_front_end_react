import { Button } from "../buttons"
import style from "../header/style.module.css"

export const Header = () => (
    <header class={style.header}>
        <main class={style.header_main}>
            <h1 class={style.title}>ALGUM TEXTO CHAMATIVO</h1>
            <Button />
        </main>
    </header>
)