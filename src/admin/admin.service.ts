import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { db_uri, setDbUri } from 'src/comman/db-uri.store';
import { getDatabaseConnection } from 'src/databse/database.connection';


@Injectable()
export class AdminService {


  getAdminUsingId = async (id: string): Promise<any> => {
    try {
      const superAdminBaseUrl = `http://localhost:5000/admin/${id}`;

      const response = await axios.get(superAdminBaseUrl, { withCredentials: true });

  console.log('Response from superadmin:', response.data?.data);
      let database =response.data?.data.database //  "mongodb+srv://ReadyProducts:hyTlubS9k8HNdfxv@readyproducts.2u7mvrh.mongodb.net/abscdhwqu"
      if (database) {
        setDbUri(database)
        console.log("admin database uri:",db_uri)
        // const conn = await getDatabaseConnection();
      }
      
      return response.data?.data;

    } catch (error) {
      console.error(`Error fetching admin from superadmin:${error.message || error}`);
      throw error;
    }
  };

  // call the super admin and superadmin return the responce
  getAdminDatabase = async (dto: { id: string; name: string }): Promise<any> => {
    try {
      const superAdminBaseUrl = `http://localhost:9000/user/admin`
      const response = await axios.post(
        superAdminBaseUrl,
        { id: dto.id, name: dto.name },
        { withCredentials: true }
      );


      console.log('Response from superadmin:', response.data.user);

      return response.data;
    } catch (error) {
      console.error('Error fetching admin from superadmin:', error.message);
      throw error;
    }
  };

}
