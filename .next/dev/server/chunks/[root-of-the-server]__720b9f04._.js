module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/south-florida-bitcoin-meetups/pages/api/meetup.js [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MeetupAPI
]);
function MeetupAPI() {
    return async (req, res)=>{
        try {
            // Mock data for development
            const mockEvents = [
                {
                    id: '1',
                    name: 'South Florida Bitcoin Citadel - Monthly Meetup',
                    description: 'Join us for our monthly Bitcoin meetup at Magic 13 Brewing Co. in Delray Beach. Great for newcomers and veterans alike!',
                    link: 'https://www.meetup.com/south-florida-bitcoin-citadel-events/events/',
                    local_date: '2026-02-05',
                    local_time: '6:30 PM',
                    venue: {
                        name: 'Magic 13 Brewing Co.',
                        address_1: '123 Main St, Delray Beach, FL 33444'
                    },
                    group: {
                        name: 'South Florida Bitcoin Citadel Events'
                    }
                },
                {
                    id: '2',
                    name: 'Bitcoin Technical Workshop',
                    description: 'Hands-on workshop covering Bitcoin development and Lightning Network. Bring your laptop!',
                    link: 'https://www.meetup.com/south-florida-bitcoin-citadel-events/events/',
                    local_date: '2026-02-19',
                    local_time: '7:00 PM',
                    venue: {
                        name: 'Delray Beach Public Library',
                        address_1: '100 W Atlantic Ave, Delray Beach, FL 33444'
                    },
                    group: {
                        name: 'South Florida Bitcoin Citadel Events'
                    }
                }
            ];
            res.status(200).json(mockEvents);
        } catch (error) {
            console.error('Meetup API error:', error);
            res.status(500).json({
                error: 'Failed to fetch events'
            });
        }
    };
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__720b9f04._.js.map