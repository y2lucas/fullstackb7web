import './style.css'
import moonIcon from './assets/moon.svg'
import sunIcon from './assets/sun.svg'
import { searchWeather } from './services/openMeteo.ts'
import type { CombinedWeatherData } from './types/weather.ts'
import { getWeatherDescription } from './utils/weatherCode.ts'
import { getWindDirection } from './utils/windDirection.ts'

type AppState = 'empty' | 'loading' | 'result'

function requireElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector)
  if (!element) throw new Error(`Elemento não encontrado: ${selector}`)
  return element
}

function formatDate(timezone: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: timezone,
  }).format(new Date())
}

function renderResult(data: CombinedWeatherData): void {
  const temperature = requireElement<HTMLElement>('#sidebar-temperature')
  const location = requireElement<HTMLElement>('#sidebar-location')
  const date = requireElement<HTMLElement>('#sidebar-date')
  const dayNight = requireElement<HTMLElement>('#sidebar-day-night')
  const dayNightIcon = requireElement<HTMLImageElement>('#sidebar-day-night-icon')
  const condition = requireElement<HTMLElement>('#sidebar-condition')
  const humidity = requireElement<HTMLElement>('#metric-humidity')
  const apparent = requireElement<HTMLElement>('#metric-apparent')
  const precipitation = requireElement<HTMLElement>('#metric-precipitation')
  const wind = requireElement<HTMLElement>('#metric-wind')

  const isDay = data.current.is_day === 1

  temperature.textContent =
    `${data.current.temperature_2m}${data.current_units.temperature_2m}`
  location.textContent = `${data.name}, ${data.country_code}`
  date.textContent = formatDate(data.timezone)
  dayNight.textContent = isDay ? 'Dia' : 'Noite'
  dayNightIcon.src = isDay ? sunIcon : moonIcon
  dayNightIcon.alt = isDay ? 'Sol' : 'Lua'
  condition.textContent = getWeatherDescription(data.current.weather_code)
  humidity.textContent =
    `${data.current.relative_humidity_2m}${data.current_units.relative_humidity_2m}`
  apparent.textContent =
    `${data.current.apparent_temperature}${data.current_units.apparent_temperature}`
  precipitation.textContent =
    `${data.current.precipitation_probability}${data.current_units.precipitation_probability}`
  wind.textContent =
    `${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m} · ` +
    `${data.current.wind_direction_10m}° (${getWindDirection(data.current.wind_direction_10m)})`
}

const app = requireElement<HTMLDivElement>('#app')

app.innerHTML = `
  <main class="app-shell">
    <section class="search-area" aria-label="Busca de cidade">
      <form id="search-form" class="search-form">
        <label class="sr-only" for="city-input">Nome da cidade</label>
        <input
          id="city-input"
          name="city"
          type="search"
          placeholder="Digite o nome da cidade"
          autocomplete="off"
        />
        <button id="search-button" type="submit">Buscar</button>
      </form>
    </section>

    <section class="weather-card" aria-live="polite">
      <div id="empty-state" class="state-panel empty-state">
        <p class="empty-icon" aria-hidden="true">☁</p>
        <h1>Clima</h1>
        <p>Pesquise uma cidade para ver o clima.</p>
      </div>

      <div id="loading-state" class="state-panel loading-state" hidden>
        <div class="spinner" aria-hidden="true"></div>
        <p>Consultando o clima...</p>
      </div>

      <div id="result-state" class="weather-result" hidden>
        <aside class="weather-sidebar" aria-label="Dados principais do clima">
          <p id="sidebar-temperature" class="temperature"></p>
          <p id="sidebar-location" class="location"></p>
          <p id="sidebar-date" class="date"></p>
          <div class="day-night">
            <img id="sidebar-day-night-icon" src="${sunIcon}" alt="" />
            <span id="sidebar-day-night"></span>
          </div>
          <p id="sidebar-condition" class="condition"></p>
        </aside>

        <section class="weather-details" aria-label="Métricas secundárias">
          <article class="metric">
            <h2>Umidade</h2>
            <p id="metric-humidity"></p>
          </article>
          <article class="metric">
            <h2>Sensação térmica</h2>
            <p id="metric-apparent"></p>
          </article>
          <article class="metric">
            <h2>Precipitação</h2>
            <p id="metric-precipitation"></p>
          </article>
          <article class="metric">
            <h2>Vento</h2>
            <p id="metric-wind"></p>
          </article>
        </section>
      </div>
    </section>
  </main>
`

const form = requireElement<HTMLFormElement>('#search-form')
const input = requireElement<HTMLInputElement>('#city-input')
const button = requireElement<HTMLButtonElement>('#search-button')
const emptyState = requireElement<HTMLElement>('#empty-state')
const loadingState = requireElement<HTMLElement>('#loading-state')
const resultState = requireElement<HTMLElement>('#result-state')

function setState(state: AppState): void {
  emptyState.hidden = state !== 'empty'
  loadingState.hidden = state !== 'loading'
  resultState.hidden = state !== 'result'
}

setState('empty')

form.addEventListener('submit', async (event) => {
  event.preventDefault()

  const city = input.value.trim()
  input.value = city
  if (!city) return

  input.disabled = true
  button.disabled = true
  setState('loading')

  const data = await searchWeather(city)

  if (data) {
    renderResult(data)
    setState('result')
  } else {
    setState('empty')
  }

  input.disabled = false
  button.disabled = false
  input.focus()
})
