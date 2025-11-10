const sensor = new ISSLocator()
 
sensor.locate() => { lat: 34.34, 			      			     lon: 23.654}

sensor.latitude() => 34.34

sensor.longitude() => 23.654

sensor.timestamp() => 1762799332

sensor.timestampHumanReadable() => "November 10, 2025 1:57PM"

sensor.country() => "United Arab Emirates"
 
// Catch Exceptions? if not success
 