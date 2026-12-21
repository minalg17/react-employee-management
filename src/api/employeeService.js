import api from './axiosInstance';

export function getEmployees() {
    return api.get('/users');
}

export function addEmployee(employee) {
    return api.post('/users', employee);
}

export function updateEmployee(id, employee) {
    return api.put(`/users/${id}`, employee);
}

export function deleteEmployee(id) {
    return api.delete(`/users/${id}`);
}