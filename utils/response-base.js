class responseBase {
  constructor(success, message, data = null, error = null) {
    this.success = success;
    this.message = message;
    this.data = data;
    this.error = error;
  }

  static success(data, message = "Success") {
    return new responseBase(true, message, data, null);
  }

  static fail(message = "Error", error = null) {
    return new responseBase(false, message, null, error);
  }
}

module.exports = responseBase;
