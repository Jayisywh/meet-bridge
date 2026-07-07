import axios from "axios";

export const exchangeOauthCode = async (
  provider: "google" | "github",
  code: string,
  state: string,
) => {
  const res = await axios.post(
    `http://127.0.0.1:8000/api/auth/${provider}/callback`,
    null,
    {
      params: {
        code,
        state,
      },
    },
  );
  return res.data;
};
