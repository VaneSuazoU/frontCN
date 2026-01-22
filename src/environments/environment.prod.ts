export const environment = {
  production: true,
  msal: {
    clientId: '2f5365a4-a079-420f-8427-531b6fecd1ee',
    authority: 'https://CNIDEVGRP10.b2clogin.com/CNIDEVGRP10.onmicrosoft.com/B2C_1_UF_CNIDEVGRP10',
    knownAuthorities: ['CNIDEVGRP10.b2clogin.com'],
    redirectUri: 'http://localhost:4200/',
  },
  api: {
    baseUrl: 'http://docker-lab-host:8080',
    scope: '',
  },
};
