// eslint-disable-next-line @typescript-eslint/no-var-requires
const fs = require('fs');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { execSync } = require('child_process');

// Configure npm authentication if NPM_TOKEN is provided
if (process.env.NPM_TOKEN) {
  console.log('Configuring npm authentication...');
  try {
    execSync(
      `npm config set //registry.npmjs.org/:_authToken "${process.env.NPM_TOKEN}"`,
      { stdio: 'inherit' },
    );
    console.log('✓ NPM authentication configured');
  } catch (error) {
    console.error('Failed to configure npm authentication:', error.message);
    process.exit(1);
  }
} else {
  console.warn(
    'Warning: NPM_TOKEN not provided, may fail for private packages',
  );
}

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const depTypes = ['dependencies', 'devDependencies'];
const ENV = process.env.NODE_ENV || 'stage'; // set NODE_ENV=production for production

const ordersPackages = [];

depTypes.forEach((depType) => {
  if (!pkg[depType]) return;
  Object.keys(pkg[depType]).forEach((dep) => {
    if (dep.startsWith('@orders.co/')) {
      ordersPackages.push(dep);
      // if (ENV === 'production') {
      //   // Set to latest tag to get latest stable version
      //   pkg[depType][dep] = 'latest';
      //   console.log(`[${ENV}] Set ${dep} to latest tag`);
      // } else {
      //   // Set to stage tag to get latest stage version
      //   pkg[depType][dep] = 'stage';
      //   console.log(`[${ENV}] Set ${dep} to stage tag`);
      // }
    }
  });
});

// Write updated package.json
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2));

// Install each @orders.co package explicitly with the tag to force latest
if (ordersPackages.length > 0) {
  const tag = ENV === 'production' ? 'latest' : 'stage';
  const packagesWithTag = ordersPackages
    .map((pkg) => `${pkg}@${tag}`)
    .join(' ');

  console.log(`Installing packages with ${tag} tag: ${packagesWithTag}`);
  try {
    execSync(`npm install ${packagesWithTag}`, { stdio: 'inherit' });
    console.log(
      `Successfully installed @orders.co packages with latest ${tag} tag versions`,
    );
  } catch (error) {
    console.error('Error installing packages:', error.message);
    process.exit(1);
  }
}
