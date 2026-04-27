import style from '../navbar/style.module.css'

export const Navbar = () => (
    <nav class={style.nav}>
        <span class={style.logo}>LOGO</span>
        <ul class={style.ul_nav}>
            <li><a href="#">HOME</a></li>
            <li><a href="#">SOBRE</a></li>
            <li><a href="#">PRODUTOS</a></li>
            <li><a href="#">CONTATO</a></li>
        </ul>
    </nav>
)