
import { db } from "./db";
import { users, songs, type User, type InsertUser, type Song, type InsertSong } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getSongs(userId: number): Promise<Song[]>;
  createSong(userId: number, song: InsertSong): Promise<Song>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getSongs(userId: number): Promise<Song[]> {
    return await db.select().from(songs).where(eq(songs.userId, userId));
  }

  async createSong(userId: number, insertSong: InsertSong): Promise<Song> {
    const [song] = await db.insert(songs).values({ ...insertSong, userId }).returning();
    return song;
  }
}

export const storage = new DatabaseStorage();
