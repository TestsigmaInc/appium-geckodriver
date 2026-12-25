import {GeckoDriver} from '../../lib/driver.js';
import {expect} from 'chai';

describe('GeckoDriver', function () {
  it('should exist', function () {
    expect(GeckoDriver).to.exist;
  });
});
