// Supabase project for syncing progress between iPads: the same one Tom's Chalkboard uses.
// This app hashes its keys with its own 'man-places:' prefix, so its rows are separate.
// The publishable key is safe in a web page: the database only allows the two
// functions in the Chalkboard's supabase/schema.sql, and rows are found only by a private family code.
window.PLACES_CONFIG = {
  supabaseUrl: 'https://dvjmvrxafqjsinqdkayi.supabase.co',
  supabaseKey: 'sb_publishable_PDQCrFu_bTBVDPLB6TnldQ_Qv1tXS_8',
};
