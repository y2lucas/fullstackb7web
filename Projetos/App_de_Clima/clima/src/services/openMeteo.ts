import type {
  CombinedWeatherData,
  CurrentWeather,
  CurrentWeatherUnits,
  ForecastResponse,
  GeocodingResult,
  GeocodingResponse,
  WeatherResult,
} from '../types/weather.ts'

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const CURRENT_FIELDS =
  'precipitation_probability,temperature_2m,relative_humidity_2m,apparent_temperature,is_day,wind_speed_10m,wind_direction_10m,precipitation,weather_code'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function isString(value: unknown): value is string {
  return typeof value === 'string'
}

function isGeocodingResult(value: unknown): value is GeocodingResult {
  return (
    isRecord(value) &&
    isString(value.name) &&
    value.name.trim().length > 0 &&
    isFiniteNumber(value.latitude) &&
    isFiniteNumber(value.longitude) &&
    isString(value.country_code) &&
    value.country_code.trim().length > 0 &&
    isString(value.timezone) &&
    value.timezone.trim().length > 0
  )
}

function isCurrentWeather(value: unknown): value is CurrentWeather {
  return (
    isRecord(value) &&
    isFiniteNumber(value.temperature_2m) &&
    isFiniteNumber(value.relative_humidity_2m) &&
    isFiniteNumber(value.apparent_temperature) &&
    (value.is_day === 0 || value.is_day === 1) &&
    isFiniteNumber(value.wind_speed_10m) &&
    isFiniteNumber(value.wind_direction_10m) &&
    isFiniteNumber(value.precipitation_probability) &&
    isFiniteNumber(value.precipitation) &&
    isFiniteNumber(value.weather_code)
  )
}

function isCurrentWeatherUnits(value: unknown): value is CurrentWeatherUnits {
  return (
    isRecord(value) &&
    isString(value.temperature_2m) &&
    isString(value.relative_humidity_2m) &&
    isString(value.apparent_temperature) &&
    isString(value.is_day) &&
    isString(value.wind_speed_10m) &&
    isString(value.wind_direction_10m) &&
    isString(value.precipitation_probability) &&
    isString(value.precipitation) &&
    isString(value.weather_code)
  )
}

function isGeocodingResponse(value: unknown): value is GeocodingResponse {
  return (
    isRecord(value) &&
    Array.isArray(value.results) &&
    value.results.length > 0 &&
    isGeocodingResult(value.results[0])
  )
}

function isForecastResponse(value: unknown): value is ForecastResponse {
  return (
    isRecord(value) &&
    isCurrentWeather(value.current) &&
    isCurrentWeatherUnits(value.current_units)
  )
}

async function fetchJson(url: URL): Promise<unknown | null> {
  try {
    const response = await fetch(url)
    if (!response.ok) return null
    return (await response.json()) as unknown
  } catch {
    return null
  }
}

export async function searchCity(cityName: string): Promise<GeocodingResult | null> {
  const trimmedCity = cityName.trim()
  if (!trimmedCity) return null

  const url = new URL(GEOCODING_URL)
  url.search = new URLSearchParams({
    name: trimmedCity,
    count: '1',
    language: 'pt',
    format: 'json',
  }).toString()

  const data = await fetchJson(url)
  if (!isGeocodingResponse(data)) return null

  return data.results[0]
}

export async function getWeather(
  latitude: number,
  longitude: number,
  timezone: string,
): Promise<WeatherResult | null> {
  const trimmedTimezone = timezone.trim()
  if (
    !Number.isFinite(latitude) ||
    latitude < -90 ||
    latitude > 90 ||
    !Number.isFinite(longitude) ||
    longitude < -180 ||
    longitude > 180 ||
    !trimmedTimezone
  ) {
    return null
  }

  const url = new URL(FORECAST_URL)
  url.search = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: CURRENT_FIELDS,
    timezone: trimmedTimezone,
  }).toString()

  const data = await fetchJson(url)
  if (!isForecastResponse(data)) return null

  return {
    current: data.current,
    current_units: data.current_units,
  }
}

export async function searchWeather(cityName: string): Promise<CombinedWeatherData | null> {
  const city = await searchCity(cityName)
  if (!city) return null

  const weather = await getWeather(city.latitude, city.longitude, city.timezone)
  if (!weather) return null

  return {
    ...city,
    ...weather,
  }
}
