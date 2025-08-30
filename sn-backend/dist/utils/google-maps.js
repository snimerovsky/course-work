import got from 'got';
export async function sn_processAssistantRecommendation({ hikingTrailDescription: sn_hikingTrailDescription, hikingTrailAddress: sn_hikingTrailAddress }) {
    const { result: sn_result } = await got.post(`https://addressvalidation.googleapis.com/v1:validateAddress?key=${process.env.GOOGLE_MAPS_API_KEY}`, {
        json: { address: { addressLines: [sn_hikingTrailAddress] } }
    }).json();
    const sn_isConfirmed = !sn_result.address.addressComponents.some((sn_component) => sn_component.confirmationLevel === 'UNCONFIRMED_AND_SUSPICIOUS');
    const sn_placeDetails = await got.get(`https://places.googleapis.com/v1/places/${sn_result.geocode.placeId}`, {
        headers: { 'X-Goog-Api-Key': process.env.GOOGLE_MAPS_API_KEY, 'X-Goog-FieldMask': 'googleMapsUri,photos' }
    }).json();
    const sn_photoName = sn_placeDetails.photos[0].name;
    const sn_photoUrl = `https://places.googleapis.com/v1/${sn_photoName}/media?maxHeightPx=300&maxWidthPx=500&key=${process.env.GOOGLE_MAPS_API_KEY}`;
    const sn_googleMapsLink = sn_placeDetails.googleMapsUri;
    const sn_message = `${sn_hikingTrailDescription}
  
${sn_isConfirmed ? '✅ Confirmed by Google Maps' : '❌ Not confirmed by Google Maps'}
Link[${sn_googleMapsLink}]`;
    return { sn_message, sn_photoUrl };
}
//# sourceMappingURL=google-maps.js.map