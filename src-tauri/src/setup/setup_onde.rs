pub fn setup_onde(installation_id: &str, gresiq_environment: &str) {
    std::env::set_var("GRESIQ_ENVIRONMENT", gresiq_environment);
    std::env::set_var("ONDE_EDGE_ID", installation_id);
}
