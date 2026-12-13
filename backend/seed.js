/**
 * Seed script — creates one admin account and sample events.
 * Run once: npm run seed
 */
const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');
const Event = require('./models/Event');

const sampleEvents = [
  {
    title: 'Annual Tech Fest 2024',
    description:
      'Join us for the biggest technical festival of the year! Featuring hackathons, coding competitions, project showcases, and talks by industry experts. Open to all departments.',
    category: 'Technical',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    time: '09:00 AM',
    venue: 'Main Auditorium',
    totalSeats: 500,
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
    organizer: 'Computer Science Department',
  },
  {
    title: 'Cultural Night 2024',
    description:
      'An evening of music, dance, drama, and art celebrating the diverse cultural heritage of our campus. Performances by student clubs and invited artists.',
    category: 'Cultural',
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    time: '06:00 PM',
    venue: 'Open Air Theatre',
    totalSeats: 800,
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800',
    organizer: 'Student Council',
  },
  {
    title: 'Inter-College Sports Meet',
    description:
      'Compete with the best athletes from colleges across the region. Events include cricket, football, basketball, athletics, and badminton.',
    category: 'Sports',
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    time: '08:00 AM',
    venue: 'Sports Ground & Indoor Stadium',
    totalSeats: 300,
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    organizer: 'Sports Committee',
  },
  {
    title: 'Web Development Workshop',
    description:
      'A hands-on 2-day workshop covering modern web development with React, Node.js, and MongoDB. Bring your laptop. Certificates will be provided.',
    category: 'Workshop',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    time: '10:00 AM',
    venue: 'Lab Complex - Room 301',
    totalSeats: 60,
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
    organizer: 'Web Dev Club',
  },
  {
    title: 'Career Guidance Seminar',
    description:
      'Industry professionals share insights on career paths, resume building, interview preparation, and emerging job trends. Q&A session included.',
    category: 'Seminar',
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    time: '11:00 AM',
    venue: 'Seminar Hall B',
    totalSeats: 200,
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800',
    organizer: 'Training & Placement Cell',
  },
  {
    title: 'Freshers Welcome Party',
    description:
      'A warm welcome for the new batch of students! Games, music, performances, and an opportunity to meet seniors and faculty. Dinner included.',
    category: 'Cultural',
    date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    time: '05:00 PM',
    venue: 'College Lawn',
    totalSeats: 400,
    imageUrl: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=800',
    organizer: 'Student Council',
  },
];

const seedDB = async () => {
  await connectDB();

  try {
    // Clear existing data
    await Admin.deleteMany({});
    await Event.deleteMany({});

    // Create admin
    const admin = await Admin.create({
      name: 'Campus Admin',
      email: 'admin@campus.edu',
      password: 'admin123',
    });

    console.log('✅ Admin created:');
    console.log('   Email   : admin@campus.edu');
    console.log('   Password: admin123');

    // Create events
    const eventsWithAdmin = sampleEvents.map((e) => ({ ...e, createdBy: admin._id }));
    await Event.insertMany(eventsWithAdmin);

    console.log(`✅ ${sampleEvents.length} sample events created`);
    console.log('\n🎉 Database seeded successfully!');
  } catch (error) {
    console.error('❌ Seed error:', error.message);
  } finally {
    mongoose.connection.close();
  }
};

seedDB();
