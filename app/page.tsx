"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const services = [
  ["Мужская стрижка", "45 мин", "1 200 ₽"],
  ["Стрижка машинкой", "30 мин", "800 ₽"],
  ["Моделирование бороды", "30 мин", "700 ₽"],
  ["Стрижка + борода", "75 мин", "1 700 ₽"],
];

const looks = [
  ["img/work-1.webp", "Чистый fade"],
  ["img/work-2.webp", "Текстурный crop"],
  ["img/work-3.webp", "Мягкая классика"],
  ["img/work-4.webp", "Форма бороды"],
  ["img/work-5.webp", "Чёткий контур"],
  ["img/work-6.webp", "Стрижка + борода"],
];

const times = ["Сегодня · 18:30", "Сегодня · 20:00", "Завтра · 11:30"];

function DemoBooking({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState(services[0][0]);
  const [time, setTime] = useState(times[0]);

  const close = () => {
    onClose();
    window.setTimeout(() => setStep(0), 250);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="booking-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => event.target === event.currentTarget && close()}
        >
          <motion.section
            className="booking-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Локальная демо-запись CUTBASE"
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
          >
            <header>
              <div>
                <span className="booking-index">0{Math.min(step + 1, 3)}</span>
                <strong>демо-запись</strong>
              </div>
              <button type="button" aria-label="Закрыть демо-запись" onClick={close}>×</button>
            </header>

            {step === 0 && (
              <div className="booking-body">
                <p className="eyebrow">Шаг 1 из 3</p>
                <h2>Что делаем?</h2>
                <div className="choice-list">
                  {services.map(([name, , price]) => (
                    <button className={service === name ? "active" : ""} key={name} onClick={() => setService(name)}>
                      <span>{name}</span><strong>{price}</strong>
                    </button>
                  ))}
                </div>
                <button className="button button-primary" onClick={() => setStep(1)}>Выбрать время →</button>
              </div>
            )}

            {step === 1 && (
              <div className="booking-body">
                <p className="eyebrow">Шаг 2 из 3</p>
                <h2>Когда удобно?</h2>
                <div className="time-grid">
                  {times.map((item) => (
                    <button className={time === item ? "active" : ""} key={item} onClick={() => setTime(item)}>{item}</button>
                  ))}
                </div>
                <p className="privacy-note">Это локальный сценарий: имя, телефон и аккаунт не запрашиваются.</p>
                <button className="button button-primary" onClick={() => setStep(2)}>Подтвердить демо →</button>
              </div>
            )}

            {step === 2 && (
              <div className="booking-body booking-done">
                <span className="done-mark">✓</span>
                <p className="eyebrow">Сценарий завершён</p>
                <h2>Слот условно забронирован</h2>
                <p>{service}<br />{time}</p>
                <p className="privacy-note">Настоящая запись не создана, данные не собирались. В клиентском проекте этот шаг подключается к CRM или Telegram.</p>
                <button className="button button-primary" onClick={close}>Готово</button>
              </div>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <main id="top">
      <header className="topbar">
        <a className="logo" href="#top">CUT<span>BASE</span></a>
        <nav aria-label="Навигация по странице">
          <a href="#services">Прайс</a>
          <a href="#looks">Образы</a>
          <a href="#concept">Концепция</a>
        </nav>
        <button onClick={() => setBookingOpen(true)}>Демо-запись ↗</button>
      </header>

      <section className="hero">
        <img src="img/hero.webp" alt="" aria-hidden="true" />
        <div className="hero-shade" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <p className="eyebrow">Барбершоп · портфолио-концепция</p>
          <h1>Стрижки<br /><em>без ожидания.</em></h1>
          <p>Лендинг сразу показывает характер бренда, цены и свободные слоты. Запись можно потрогать — без телефона, регистрации и передачи данных.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => setBookingOpen(true)}>Попробовать запись</button>
            <a className="button button-ghost" href="#looks">Смотреть образы ↓</a>
          </div>
        </motion.div>
        <div className="hero-stat">
          <span>Сценарий записи</span>
          <strong>3 шага</strong>
          <small>без звонка и анкеты</small>
        </div>
      </section>

      <div className="tape" aria-label="Направления">
        <div>FADE · CROP · CLASSIC · BEARD · TEXTURE · FADE · CROP · CLASSIC · BEARD · TEXTURE ·</div>
      </div>

      <section className="services" id="services">
        <div className="section-heading">
          <p className="eyebrow">01 · Прайс</p>
          <h2>Выбор без<br />лишних слов</h2>
          <p>Демонстрационные цены показывают, как понятный интерфейс снимает вопросы ещё до записи.</p>
        </div>
        <div className="service-list">
          {services.map(([name, duration, price], index) => (
            <motion.button
              key={name}
              onClick={() => setBookingOpen(true)}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * .06 }}
            >
              <span className="service-index">0{index + 1}</span>
              <strong>{name}</strong>
              <small>{duration}</small>
              <b>{price}</b>
              <i>↗</i>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="looks" id="looks">
        <div className="looks-title">
          <p className="eyebrow">02 · Визуальный каталог</p>
          <h2>Не объясняй.<br /><em>Покажи.</em></h2>
        </div>
        <div className="looks-grid">
          {looks.map(([src, label], index) => (
            <motion.figure
              key={src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: (index % 3) * .08 }}
            >
              <img src={src} alt={label} loading="lazy" />
              <figcaption><span>0{index + 1}</span>{label}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className="concept" id="concept">
        <div>
          <p className="eyebrow">03 · Что продаёт этот сайт</p>
          <h2>Сильный образ.<br />Понятный путь.</h2>
        </div>
        <div className="concept-grid">
          <article><span>01</span><h3>Характер с первого экрана</h3><p>Контрастная типографика и настоящая предметная фотография вместо шаблонной сетки.</p></article>
          <article><span>02</span><h3>Прайс без пряток</h3><p>Человек сразу видит порядок цены и быстрее принимает решение.</p></article>
          <article><span>03</span><h3>Интерактив вместо обещаний</h3><p>Локальная демо-запись показывает механику будущего бота или CRM.</p></article>
        </div>
      </section>

      <section className="studio-cta">
        <p className="eyebrow">Великолепие Технологий</p>
        <h2>Создадим бренду<br /><em>свой характер.</em></h2>
        <a className="button button-light" href="https://velikiyfactory.com/#contact">Обсудить похожий проект ↗</a>
      </section>

      <footer>© CUTBASE 2026 · Демо-проект студии «Великолепие Технологий»</footer>
      <DemoBooking open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </main>
  );
}
