import './About.css'

export function About() {
    return (
        <section className="about__block">
            <div className="about__kontent">
                <span className="about__info">O программе</span>
                <h2 className="about__title">Баллы, награды и понятный путь заявки</h2>
                <p className="about__text">Программа лояльности — часть экосистемы Сигмы. Здесь участник видит баланс, выбирает награды и следит за статусом.</p>
            </div>
            <ul className="about__rules">
                <li className="about__item">
                    <div className="about__header">
                        <b className="about__number">01</b>
                        <strong className="about__heading">Получайте баллы</strong>
                    </div>
                    <p className="about__rule">За активности, достижения и действия, которые задаёт администратор программы.</p>
                </li>
                <li className="about__item">
                    <div className="about__header">
                        <b className="about__number">02</b>
                        <strong className="about__heading">Выбирайте награды</strong>
                    </div>
                    <p className="about__rule">Сравнивайте стоимость с балансом и оформляйте заявку в несколько шагов.</p>
                </li>
                <li className="about__item">
                    <div className="about__header">
                        <b className="about__number">03</b>
                        <strong className="about__heading">Следите за заявкой</strong>
                    </div>
                    <p className="about__rule">Raida принимает заявку в процесс обработки, а статус возвращается в личный кабинет.</p>
                </li>
            </ul>
            <article className="raida">
                <div className="raida__point">
                    <strong className="raida__name">raida</strong>
                    <span className="raida__info">платформа управления процессами</span>
                </div>
                <p className="raida__text">
                    Raida не заменяет кабинет Сигмы: она отвечает за внутренний процесс согласования и исполнения заявки.
                </p>
                <a href="https://start.cloveri.com/project/raida/" className="raida__link" target='_blank'>Подробнее о Raida ↗</a>
            </article>
        </section>
    )
}