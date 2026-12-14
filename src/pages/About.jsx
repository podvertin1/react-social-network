function About() {
    return (
        <section className="page about-page">
            <h1>О проекте</h1>
            <p className="about-lead">
                Веб-приложение социальной сети, разработанное на React в рамках
                учебного проекта. Здесь можно публиковать и редактировать посты,
                настраивать профиль, следить за погодой и курсами валют.
            </p>

            <div className="about-block">
                <h2>Основной функционал</h2>
                <ul className="about-list">
                    <li>Публикация, редактирование и удаление постов с сохранением в LocalStorage</li>
                    <li>Личный профиль с загрузкой аватарки и сменой имени пользователя</li>
                    <li>Переключение светлой и тёмной темы оформления</li>
                    <li>Прогноз погоды по любому городу (Open-Meteo API)</li>
                    <li>Актуальные курсы валют Центрального банка РФ</li>
                </ul>
            </div>

            <div className="about-block">
                <h2>Стек технологий</h2>
                <div className="tech-tags">
                    <span className="tech-tag">React 19</span>
                    <span className="tech-tag">React Router</span>
                    <span className="tech-tag">Context API</span>
                    <span className="tech-tag">Vite</span>
                    <span className="tech-tag">REST API (Fetch)</span>
                    <span className="tech-tag">LocalStorage</span>
                </div>
            </div>

            <p className="about-footer">Разработчик: <strong>Andrey</strong></p>
        </section>
    );
}

export default About;
