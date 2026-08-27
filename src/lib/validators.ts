/**
 * Validação de CNPJ com dígitos verificadores
 */
export const validateCNPJ = (cnpj: string): boolean => {
  const numeros = cnpj.replace(/\D/g, "");

  if (numeros.length !== 14) return false;

  // se todos os dígitos forem iguais
  if (/^(\d)\1{13}$/.test(numeros)) return false;

  // Calcula primeiro dígito verificador
  let soma = 0;
  let multiplicador = 5;
  for (let i = 0; i < 8; i++) {
    soma += parseInt(numeros[i]) * multiplicador;
    multiplicador--;
    if (multiplicador === 1) multiplicador = 9;
  }
  let resto = soma % 11;
  const primeiroDigito = resto < 2 ? 0 : 11 - resto;

  // Calcula segundo dígito verificador
  soma = 0;
  multiplicador = 6;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(numeros[i]) * multiplicador;
    multiplicador--;
    if (multiplicador === 1) multiplicador = 9;
  }
  resto = soma % 11;
  const segundoDigito = resto < 2 ? 0 : 11 - resto;

  return (
    parseInt(numeros[8]) === primeiroDigito &&
    parseInt(numeros[9]) === segundoDigito
  );
};

/**
 * Formata CNPJ para o padrão XX.XXX.XXX/XXXX-XX
 */
export const formatCNPJ = (value: string): string => {
  const numeros = value.replace(/\D/g, "");

  return numeros
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2")
    .slice(0, 18);
};
