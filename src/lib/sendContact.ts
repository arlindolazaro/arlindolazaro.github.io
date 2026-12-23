export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

const ENDPOINT = 'https://formsubmit.co/ajax/arlindolazaro202@gmail.com';

/** Devolve true só quando o FormSubmit confirma. Aborta após 30 s para nunca ficar preso. */
export const sendContact = async ({ name, email, message }: ContactPayload): Promise<boolean> => {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    keepalive: true,
    signal: AbortSignal.timeout(30_000),
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name,
      email,
      message,
      _replyto: email,
      _subject: `Portfólio: mensagem de ${name}`,
      _captcha: 'false',
      _template: 'table',
    }),
  });
  if (!response.ok) return false;
  const result = await response.json();
  return String(result.success) === 'true';
};
