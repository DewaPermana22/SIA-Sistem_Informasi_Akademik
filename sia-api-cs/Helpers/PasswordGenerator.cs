using BCrypt.Net;

namespace sia_api_cs.Helpers
{
    public static class PasswordHelper
    {
        private const string DEFAULT_PASSWORD_SUFFIX = "12345678";

        public static string GenerateDefaultPassword(string username)
        {
            if (string.IsNullOrWhiteSpace(username))
                throw new ArgumentException("Username tidak boleh kosong", nameof(username));

            // Bersihkan username dan gabung dengan suffix
            var cleanUsername = username.Trim().ToLower();
            var defaultPassword = $"{cleanUsername}{DEFAULT_PASSWORD_SUFFIX}";

            return defaultPassword;
        }

        public static string HashPassword(string password)
        {
            if (string.IsNullOrWhiteSpace(password))
                throw new ArgumentException("Password tidak boleh kosong", nameof(password));

            return BCrypt.Net.BCrypt.HashPassword(password, workFactor: 12);
        }

        public static bool VerifyPassword(string password, string hash)
        {
            if (string.IsNullOrWhiteSpace(password) || string.IsNullOrWhiteSpace(hash))
                return false;

            try
            {
                return BCrypt.Net.BCrypt.Verify(password, hash);
            }
            catch
            {
                return false;
            }
        }

        public static string GenerateAndHashDefaultPassword(string username)
        {
            var defaultPassword = GenerateDefaultPassword(username);
            return HashPassword(defaultPassword);
        }
        public static bool IsUsingDefaultPassword(string username, string hashedPassword)
        {
            var defaultPassword = GenerateDefaultPassword(username);
            return VerifyPassword(defaultPassword, hashedPassword);
        }
    }
}
