import User from './User.js';

class Admin extends User {
  constructor(name, email) {
    super(name, email);
  }

  getRole() {
    return 'Admin';
  }
}

export default Admin;
