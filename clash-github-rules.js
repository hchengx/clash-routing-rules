function main(config) {
    const repository = "hchengx/clash-routing-rules";
    const branch = "master";
    const googleGroup = "🔍 Google";
    const groups = (config["proxy-groups"] || []).map(group => group.name);
    const steamGroup = groups.find(name => /steam/i.test(name)) || googleGroup;

    const baseUrl = "https://raw.githubusercontent.com/" + repository + "/" + branch + "/rules/";
    const entries = [
        ["custom-steam-direct", "steam-direct.yaml", "DIRECT"],
        ["custom-steam-proxy", "steam-proxy.yaml", steamGroup],
        ["custom-google", "google.yaml", googleGroup]
    ];
    const providers = { ...config["rule-providers"] };
    const rules = [];

    for (const [name, file, policy] of entries) {
        if (policy !== "DIRECT" && !groups.includes(policy)) {
            continue;
        }
        providers[name] = {
            type: "http",
            behavior: "classical",
            format: "yaml",
            url: baseUrl + file,
            interval: 3600
        };
        rules.push("RULE-SET," + name + "," + policy);
    }

    config["rule-providers"] = providers;
    config.rules = rules.concat((config.rules || []).filter(rule =>
        !entries.some(([name]) => rule.startsWith("RULE-SET," + name + ","))
    ));
    return config;
}
