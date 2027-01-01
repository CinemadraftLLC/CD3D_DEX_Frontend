// The site's files import each other without ".js", which Next.js allows and plain Node does not.
import { registerHooks } from 'node:module';

registerHooks({
  resolve(specifier, context, next) {
    const ours = specifier.startsWith('.') && !/\.\w+$/.test(specifier);
    return next(ours ? `${specifier}.js` : specifier, context);
  },
});
