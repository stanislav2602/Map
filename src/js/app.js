export default class ErrorRepository {
  constructor() {
    this.errors = new Map([
      [400, 'Bad request'],
      [401, 'Unauthorized'],
      [403, 'Forbidden'],
      [404, 'Not found'],
      [500, 'Internal server error'],
      [502, 'Bad geteway'],
      [503, 'Service unavailable'],
    ]);
  }

  translate(code) {
    if (this.errors.has(code)) {
      return this.errors.get(code);
    }

    return 'Unknown error';
  }
}
