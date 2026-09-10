import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Profile } from "./profile.entity";

@Entity(
  { name: 'users' } // Especifica el nombre de la tabla en la base de datos si es necesario
)
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  password: string;

  @Column({ type: 'varchar', length: 50 })
  role: string;

  @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'updated_at' })
  updateAt: Date;

  @OneToOne(() => Profile, {
    nullable: false, // Permite que el perfil sea opcional
    // eager: true, // Esto carga el perfil automáticamente al cargar el usuario
    cascade: true, // Esto permite que las operaciones de creación, actualización y eliminación se propaguen al perfil
  })
  @JoinColumn({name: 'profile_id'}) // Esto indica que esta entidad es la propietaria de la relación
  profile: Profile;
}
