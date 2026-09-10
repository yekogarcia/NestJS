import { Column, CreateDateColumn, Entity, ManyToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: 'posts' })
export class Post {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({type: 'varchar', length: 100})
    title: string;

    @Column({type: 'text'})
    content: string;

    @Column({ type: 'varchar', length: 255, name: 'cover_image' })
    coverImage: string;

    @Column({ type: 'varchar', length: 255 })
    summary: string;

    @Column({ type: 'boolean', default: false, name: 'is_draft' })
    isDraft: boolean;

    @Column({ type: 'int', name: 'author_id' })
    authorId: number;

    @CreateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', name: 'updated_at' })
    updateAt: Date;

    // @ManyToMany(() => Post, (post) => post.id, {
    //     cascade: true, // Permite que las operaciones de creación, actualización y eliminación se propague a los posts relacionados
    // })
    // relatedPosts: Post[];
}
