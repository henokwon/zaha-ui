// SITE is a service binding to the existing Git-connected static site.
export default {
  async fetch(request, env) {
    return env.SITE.fetch(request);
  },
};
