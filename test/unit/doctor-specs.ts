import {expect} from 'chai';
import {androidHomeCheck, androidSdkCheck} from '../../lib/doctor/optional-checks.js';
import {geckodriverCheck} from '../../lib/doctor/required-checks.js';

describe('doctor checks', function () {
  it('should load the optional checks', function () {
    expect(androidHomeCheck.isOptional()).to.be.true;
    expect(androidSdkCheck.isOptional()).to.be.true;
  });

  it('should run the geckodriver check', async function () {
    expect(await geckodriverCheck.diagnose()).to.have.property('ok');
  });
});
