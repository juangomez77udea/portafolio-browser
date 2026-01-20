export const mfConfig = {
  name: "browser",
  filename: "remoteEntry.js",
  exposes: {
    "./Browser": "./src/pages/Layout.tsx",
  },
  shared: {
  react: { singleton: true, eager: true, requiredVersion: "^19.0.0" },
  "react-dom": { singleton: true, eager: true, requiredVersion: "^19.0.0" },
  "react-router-dom": { singleton: true, eager: true, requiredVersion: "^6.28.0" },
},
  dts: false,
};
