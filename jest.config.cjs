module.exports = {
  testEnvironment: 'jsdom', // Tarayıcı ortamını simüle eder
  transformIgnorePatterns: [
    // uuid paketini ve diğer ESM paketlerini ignore listesinden çıkar ki Jest bunları transform edebilsin
    'node_modules/(?!(uuid)/)',
  ],
  transform: {
    '^.+\\.vue$': 'vue-jest', // Vue dosyalarını işle
    '^.+\\.ts$': 'ts-jest', // TypeScript dosyalarını işle
    '^.+\\.js$': 'babel-jest', // JS dosyalarını işle
  },
  moduleFileExtensions: ['vue', 'js', 'json', 'jsx', 'ts', 'tsx', 'node'],
  testMatch: ['**/tests/**/*.spec.ts'], // Test dosyalarının nerede aranacağı
};
