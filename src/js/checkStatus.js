export default function checkStatus(gamerParams) {
  if (gamerParams.health < 15) {
    return "critical";
  }

  if (gamerParams.health <= 50) {
    return "wounded";
  }

  return "healthy";
}
