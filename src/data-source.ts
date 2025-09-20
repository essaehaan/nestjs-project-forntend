import { DataSource } from 'typeorm';
import { User } from './users/entities/user.entity';

export default new DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: '1234',
    database: 'typeorm_db',
    synchronize: false,
    logging: true,
    entities: [User],
    migrations: ['src/migrations/*.ts'],
});
