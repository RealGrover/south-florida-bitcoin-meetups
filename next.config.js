module.exports = {
  images: {
    domains: [
      'meetup.com',
      'eventbrite.com',
      'pbs.twimg.com'
    ]
  },
  env: {
    NEXT_PUBLIC_MEETUP_API_KEY: process.env.NEXT_PUBLIC_MEETUP_API_KEY,
    NEXT_PUBLIC_EVENTBRITE_API_KEY: process.env.NEXT_PUBLIC_EVENTBRITE_API_KEY
  }
};