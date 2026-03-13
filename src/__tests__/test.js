import ErrorRepository from '../js/app';

describe('ErrorRepository', () => {
  let errorRep;

  beforeEach(() => {
    errorRep = new ErrorRepository();
  });

  test('correct error message', () => {
    expect(errorRep.translate(400)).toBe('Bad request');
    expect(errorRep.translate(404)).toBe('Not found');
    expect(errorRep.translate(500)).toBe('Internal server error');
  });

  test('unknown error', () => {
    expect(errorRep.translate(999)).toBe('Unknown error');
  });

  test('non-numeric input data', () => {
    expect(errorRep.translate('400')).toBe('Unknown error');
    expect(errorRep.translate(null)).toBe('Unknown error');
    expect(errorRep.translate(undefined)).toBe('Unknown error');
  });
});
