const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

exports.getAllVessels = async (req, res) => {
  try {
    const { status, search } = req.query;
    
    const where = {};
    if (status && status !== 'all') {
      where.status = status;
    }
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { imoNumber: { contains: search, mode: 'insensitive' } }
      ];
    }

    const vessels = await prisma.vessel.findMany({
      where,
      include: {
        user: {
          select: { name: true, username: true }
        },
        cargo: true
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(vessels);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.createVessel = async (req, res) => {
  try {
    const { name, imoNumber, size, capacity, arrival, departure, berth } = req.body;
    const userId = req.user.id;

    const vessel = await prisma.vessel.create({
      data: {
        name,
        imoNumber,
        size,
        capacity,
        arrival: new Date(arrival),
        departure: new Date(departure),
        berth,
        userId
      },
      include: {
        user: {
          select: { name: true, username: true }
        }
      }
    });

    // Log activity
    await prisma.activity.create({
      data: {
        type: 'VESSEL_ARRIVED',
        description: `Vessel ${name} scheduled for arrival`,
        userId,
        vesselId: vessel.id
      }
    });

    res.status(201).json(vessel);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateVesselStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user.id;

    const vessel = await prisma.vessel.update({
      where: { id },
      data: { status },
      include: {
        user: {
          select: { name: true, username: true }
        }
      }
    });

    // Log activity
    await prisma.activity.create({
      data: {
        type: status === 'DOCKED' ? 'VESSEL_ARRIVED' : 'VESSEL_DEPARTED',
        description: `Vessel ${vessel.name} status updated to ${status}`,
        userId,
        vesselId: vessel.id
      }
    });

    res.json(vessel);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
