// Type declaration for Webpack's require.context used in partenaires component
// This allows TypeScript to compile without complaining about property 'context'.

declare interface __WebpackModuleApiRequire {
  context(directory: string, useSubdirectories?: boolean, regExp?: RegExp): {
    keys(): string[];
    <T>(id: string): T;
    resolve(id: string): string;
    id: string;
  };
}

declare const require: __WebpackModuleApiRequire;
