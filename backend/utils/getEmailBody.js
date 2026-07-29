function getEmailBody(payload) {
    if (!payload) return "";

    if (payload.body && payload.body.data) {
        return Buffer.from(payload.body.data, "base64")
            .toString("utf8");
    }

    if (payload.parts) {
        for (const part of payload.parts) {

            if (
                part.mimeType === "text/plain" &&
                part.body &&
                part.body.data
            ) {
                return Buffer.from(part.body.data, "base64")
                    .toString("utf8");
            }

            const nested = getEmailBody(part);
            if (nested) return nested;
        }
    }

    return "";
}

module.exports = getEmailBody;