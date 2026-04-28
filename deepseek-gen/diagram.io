// Use this for the Weather Forecaster Microservice
Table weather_metrics {
  id integer [primary key]
  temperature float
  is_raining boolean
  wind_speed float
  recorded_at timestamp [default: `now()`]
  
  Note: 'Stores raw environmental data'
}

Table forecast_decisions {
  id integer [primary key]
  weather_id integer [unique]
  status varchar // "Postpone" or "Go Ahead"
  reason varchar // e.g., "High Wind", "Rain detected", "Optimal"
  created_at timestamp [default: `now()`]
  
  Note: 'Stores the output of the business logic'
}

// Relationship: Every decision belongs to a specific weather snapshot
Ref: weather_metrics.id < forecast_decisions.weather_id