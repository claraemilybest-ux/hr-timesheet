import { inject, Injectable, EnvironmentInjector, runInInjectionContext } from '@angular/core';
import { Employee } from '../interfaces/employee';
import { catchError, Observable, of, tap } from 'rxjs';
// IMPORTANT: Add 'collectionData' to your AngularFire imports
import { Firestore, collection, addDoc, query, where, collectionData, doc, setDoc, deleteDoc } from '@angular/fire/firestore';

/**
 * Service for handling all Employee data interactions with Cloud Firestore.
 */
@Injectable({
  providedIn: 'root', // Makes the service available everywhere
})
export class EmployeeService {
  private firestore: Firestore = inject(Firestore);

  constructor() {}

  // ... saveEmployeeHours function remains the same ...
    async saveEmployeeHours(employee: Employee): Promise<void> {
    // 1. Get a reference to the 'employee-hours' collection.
    const collectionRef = collection(this.firestore, 'employee-hours');

    // 2. Add the employee data as a new document.
    // addDoc automatically generates a unique ID for the new document.
    await addDoc(collectionRef, employee);
  }

   /**
   * Queries Firestore for employees belonging to a specific department.
   * Returns a real-time Observable that streams updates via collectionData.
   */
 getEmployeeHoursByDepartment(departmentId: string): Observable<Employee[]> {
    if (!departmentId) {
      console.log('[EmployeeService] no departmentId provided, returning empty list');
      return of([] as Employee[]);
    }
    const colRef = collection(this.firestore, 'employee-hours');
    const q = query(colRef, where('departmentId', '==', departmentId));
    const obs = collectionData(q, { idField: 'id' }) as Observable<Employee[]>;

     return obs.pipe(
      tap(list => console.log('[EmployeeService] fetched employees for', departmentId, list?.length, list)),
      catchError(err => {
        console.error('[EmployeeService] error fetching employees for', departmentId, err);
        return of([] as Employee[]);
      })
    );
  }

  async updateEmployeeHours(employee: Employee): Promise<void> {
    // 1. Get a reference to the specific document.
    const employeeDocRef = doc(this.firestore, 'employee-hours', employee.id!);

    // 2. Use setDoc() to replace the document with the new employee object.
    return await setDoc(employeeDocRef, employee);
  }

  async deleteEmployeeHours(employee: Employee): Promise<void> {
    // 1. Get a reference to the specific document using doc().
    // We use the non-null assertion operator (!) on employee.id
    // because we only call this method when employee.id is guaranteed to exist.
    const docRef = doc(this.firestore, 'employee-hours', employee.id!);

    // 2. Delete the document using the deleteDoc() function.
    return deleteDoc(docRef);
  }
}
