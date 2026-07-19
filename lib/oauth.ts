import api from "./api";

export const exchangeOauthCode = async (
  provider: "google" | "github",
  code: string,
  state: string,
) => {
  const res = await api.post(`/auth/${provider}/callback`, null, {
    params: {
      code,
      state,
    },
  });

  return res.data;
};
