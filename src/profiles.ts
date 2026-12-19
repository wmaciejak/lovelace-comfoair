import { ComfoairCardConfig, DetectHass } from './types';

export type IntegrationProfile = 'mqtt' | 'esphome' | 'comfoconnect';
type Mapping = { field: keyof ComfoairCardConfig; domain: string; suffix: string | string[] };

const MQTT: Mapping[] = [
  { field: 'tempSensor1', domain: 'sensor', suffix: 'outside_temperature' },
  { field: 'tempSensor2', domain: 'sensor', suffix: 'exhaust_temperature' },
  { field: 'tempSensor3', domain: 'sensor', suffix: 'return_temperature' },
  { field: 'tempSensor4', domain: 'sensor', suffix: 'supply_temperature' },
  { field: 'fan_speed_supply', domain: 'sensor', suffix: 'supply_fan_speed' },
  { field: 'fan_speed_exhaust', domain: 'sensor', suffix: 'exhaust_fan_speed' },
  { field: 'supply_air_level', domain: 'sensor', suffix: 'supply_air_level' },
  { field: 'return_air_level', domain: 'sensor', suffix: 'return_air_level' },
  { field: 'filterstatus', domain: 'binary_sensor', suffix: 'filter_status' },
  { field: 'bypass_valve', domain: 'binary_sensor', suffix: 'bypass_valve' },
  { field: 'preheat', domain: 'binary_sensor', suffix: 'preheating_status' },
  { field: 'summer_mode', domain: 'binary_sensor', suffix: 'summer_mode' },
  { field: 'airflow_control', domain: 'select', suffix: 'fancontrol' },
  { field: 'filter_reset', domain: 'button', suffix: 'reset_filter' },
  { field: 'filter_interval', domain: 'number', suffix: 'filter_weeks' },
];
const ESPHOME: Mapping[] = [
  { field: 'bypass_valve', domain: 'sensor', suffix: 'bypass_state' },
  { field: 'filterstatus', domain: 'sensor', suffix: 'days_remaining_filter' },
  { field: 'airflow_supply', domain: 'sensor', suffix: ['supply_air_flow','supply_fan_flow'] },
  { field: 'airflow_extract', domain: 'sensor', suffix: ['exhaust_air_flow','exhaust_fan_flow'] },
  { field: 'humidity_supply', domain: 'sensor', suffix: 'supply_air_humidity' },
  { field: 'humidity_extract', domain: 'sensor', suffix: 'extract_air_humidity' },
  { field: 'power', domain: 'sensor', suffix: ['power_usage','power_consumption_current'] },
  { field: 'energy', domain: 'sensor', suffix: ['power_total','energy_consumption_since_start'] },
  { field: 'preheater_power', domain: 'sensor', suffix: 'preheater_power_usage' },

  { field: 'tempSensor1', domain: 'sensor', suffix: 'outdoor_air_temp' },
  { field: 'tempSensor2', domain: 'sensor', suffix: 'exhaust_air_temp' },
  { field: 'tempSensor3', domain: 'sensor', suffix: 'extract_air_temp' },
  { field: 'tempSensor4', domain: 'sensor', suffix: 'post_heater_temp_after' },
  { field: 'fan_speed_supply', domain: 'sensor', suffix: 'supply_fan_speed' },
  { field: 'fan_speed_exhaust', domain: 'sensor', suffix: 'exhaust_fan_speed' },
  { field: 'supply_air_level', domain: 'sensor', suffix: 'supply_fan_duty' },
  { field: 'return_air_level', domain: 'sensor', suffix: 'exhaust_fan_duty' },
];

// Entity names exposed by michaelarnauts/home-assistant-comfoconnect. The
// integration creates a fan entity and sensors under the same HA device.
const COMFOCONNECT: Mapping[] = [
  { field: 'tempSensor1', domain: 'sensor', suffix: ['outside_temperature', 'aussenlufttemperatur'] },
  { field: 'tempSensor2', domain: 'sensor', suffix: ['exhaust_temperature', 'fortlufttemperatur'] },
  { field: 'tempSensor3', domain: 'sensor', suffix: ['inside_temperature', 'innentemperatur'] },
  { field: 'tempSensor4', domain: 'sensor', suffix: ['supply_temperature', 'zulufttemperatur'] },
  { field: 'humidity_extract', domain: 'sensor', suffix: ['inside_humidity', 'innenluftfeuchtigkeit'] },
  { field: 'humidity_supply', domain: 'sensor', suffix: ['supply_humidity', 'zuluftfeuchtigkeit'] },
  { field: 'summer_outdoor_humidity', domain: 'sensor', suffix: ['outside_humidity', 'aussenluftfeuchtigkeit'] },
  { field: 'fan_speed_supply', domain: 'sensor', suffix: ['supply_fan_speed', 'drehzahl_zuluftventilator'] },
  { field: 'fan_speed_exhaust', domain: 'sensor', suffix: ['exhaust_fan_speed', 'drehzahl_abluftventilator'] },
  { field: 'supply_air_level', domain: 'sensor', suffix: ['supply_fan_duty', 'leistung_zuluftventilator'] },
  { field: 'return_air_level', domain: 'sensor', suffix: ['exhaust_fan_duty', 'leistung_abluftventilator'] },
  { field: 'airflow_supply', domain: 'sensor', suffix: ['supply_airflow', 'luftmenge_zuluft'] },
  { field: 'airflow_extract', domain: 'sensor', suffix: ['exhaust_airflow', 'luftmenge_abluft'] },
  { field: 'bypass_valve', domain: 'sensor', suffix: ['bypass_state', 'status_bypass'] },
  { field: 'filter_days_remaining', domain: 'sensor', suffix: ['days_to_replace_filter', 'tage_bis_filterwechsel'] },
  { field: 'power', domain: 'sensor', suffix: ['ventilation_current_power_usage', 'stromverbrauch_lueftung_aktuell'] },
  { field: 'energy', domain: 'sensor', suffix: ['ventilation_total_energy_usage', 'energieverbrauch_lueftung_insgesamt'] },
  { field: 'preheater_power', domain: 'sensor', suffix: ['preheater_current_power_usage', 'stromverbrauch_vorheizregister_aktuell'] },
  { field: 'summer_mode', domain: 'binary_sensor', suffix: ['cooling_season_active', 'kuehlperiode_aktiv'] },
  { field: 'fault_entity', domain: 'binary_sensor', suffix: ['active_alarms', 'aktive_alarme'] },
  { field: 'operating_mode_control', domain: 'select', suffix: ['ventilation_mode', 'lueftungsmodus'] },
  { field: 'airflow_control', domain: 'select', suffix: ['balance_mode', 'ventilatormodus'] },
  { field: 'summer_bypass_control', domain: 'select', suffix: ['bypass_mode', 'bypass_modus'] },
  { field: 'bypass_mode_control', domain: 'select', suffix: ['bypass_mode', 'bypass_modus'] },
  { field: 'boost_mode_control', domain: 'select', suffix: ['boost_mode', 'party_timer'] },
];

export interface ProfileDetection {
  mapped: Partial<ComfoairCardConfig>;
  missing: (keyof ComfoairCardConfig)[];
  ambiguous: (keyof ComfoairCardConfig)[];
}

/** Exact role suffixes and a user-selected HA device prevent cross-device guesses. */
export function detectProfile(hass: DetectHass, profile: IntegrationProfile, deviceId: string): ProfileDetection {
  const result: ProfileDetection = { mapped: {}, missing: [], ambiguous: [] };
  for (const rule of profile === 'mqtt' ? MQTT : profile === 'esphome' ? ESPHOME : COMFOCONNECT) {
    const ids = Object.keys(hass.states).filter(id =>
      !!deviceId && hass.entities?.[id]?.device_id === deviceId &&
      id.startsWith(rule.domain + '.') && (Array.isArray(rule.suffix)?rule.suffix:[rule.suffix]).some(suffix=>id.endsWith('_'+suffix)||id===rule.domain+'.'+suffix),
    );
    if (ids.length === 1) (result.mapped as Record<string, string>)[rule.field as string] = ids[0];
    else (ids.length ? result.ambiguous : result.missing).push(rule.field);
  }
  if (profile === 'esphome') {
    if (result.mapped.bypass_valve) result.mapped.bypass_mode='positive';
    if (result.mapped.filterstatus) result.mapped.filter_mode='nonpositive';
  }
  if (profile === 'comfoconnect') {
    Object.assign(result.mapped, {
      animation: 'animated', animation_speed_source: 'level', animation_speed: 50,
      color_scale: 'auto', temp_min: -10, temp_max: 30, language: 'auto', show_legend: true,
      status_chips: ['bypass', 'filter', 'fan'], layout: 'full', recovery_mode: 'temperature',
      history_hours: 168, show_intelligence: true, show_controls: true,
      summer_minimum_difference: 2, summer_bypass_open_option: 'on', summer_bypass_auto_option: 'auto',
    });
    if (result.mapped.bypass_valve) result.mapped.bypass_mode='positive';
    if (result.mapped.filter_days_remaining) {
      result.mapped.filterstatus=result.mapped.filter_days_remaining;
      result.mapped.filter_mode='nonpositive';
    }
    result.mapped.summer_indoor_temperature = result.mapped.tempSensor3;
    result.mapped.summer_outdoor_temperature = result.mapped.tempSensor1;
    result.mapped.summer_indoor_humidity = result.mapped.humidity_extract;
    result.mapped.history_entities = [
      result.mapped.tempSensor1, result.mapped.tempSensor3, result.mapped.tempSensor4,
      result.mapped.tempSensor2, result.mapped.airflow_supply, result.mapped.airflow_extract,
      result.mapped.power,
    ].filter((entity): entity is string => typeof entity === 'string');
  }
  return result;
}
