/**
 * Mock data generator for testing the VirtualizedTree component
 * Generates hierarchical tree structure similar to the reference design
 */

/**
 * Generate mock user nodes
 */
function generateUsers(count = 10) {
  const domains = ['steerwise.com', 'techworld.com', 'innovatech.com', 'techguru.com', 'nextgeninnovations.com'];
  const firstNames = ['John', 'Alexandra', 'Sophia', 'Nova', 'Charlie', 'Ava', 'Noah', 'Olivia', 'Patrick', 'Emma'];
  const lastNames = ['Doe', 'Smith', 'Wilson', 'Davis', 'Martin', 'Brown', 'Jones', 'Moore', 'Martinez', 'Taylor'];

  return Array.from({ length: count }, (_, i) => {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];
    const domain = domains[i % domains.length];
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}`;
    
    return {
      id: `User/${email}`,
      label: `User/${email}`,
      totalChildren: 8857,
      metadata: {
        objectCount: 8857,
        size: '1.191 GB',
      },
    };
  });
}

/**
 * Generate mock business domain nodes
 */
function generateBusinessDomains() {
  return [
    {
      id: 'Business Domain',
      label: 'Business Domain',
      totalChildren: 8857,
      metadata: {
        objectCount: 8857,
      },
      children: [
        {
          id: 'Organization',
          label: 'Organization',
          totalChildren: 8857,
          metadata: {
            objectCount: 8857,
          },
          children: generateOrganizations(10),
        },
        {
          id: 'Position',
          label: 'Position',
          totalChildren: 8857,
          metadata: {
            objectCount: 8857,
          },
        },
        {
          id: 'Partner Organization',
          label: 'Partner Organization',
          totalChildren: 8857,
          metadata: {
            objectCount: 8857,
          },
        },
      ],
    },
  ];
}

/**
 * Generate mock organization nodes
 */
function generateOrganizations(count = 10) {
  const domains = ['techworld.com', 'innovatech.com', 'techguru.com', 'steerwise.com'];
  
  return Array.from({ length: count }, (_, i) => {
    const domain = domains[i % domains.length];
    return {
      id: `Organization/${domain}`,
      label: `Organization/${domain}`,
      totalChildren: 0,
      metadata: {
        objectCount: 0,
      },
    };
  });
}

/**
 * Generate mock location nodes
 */
function generateLocations() {
  return [
    {
      id: 'Location',
      label: 'Location',
      totalChildren: 8857,
      metadata: {
        objectCount: 8857,
      },
      children: generateUsers(7),
    },
  ];
}

/**
 * Generate complete mock tree data
 */
export function generateMockTreeData() {
  const users = generateUsers(10);
  
  // Add children to first user (nova.davis@steerwise.com)
  const novaDavisIndex = users.findIndex(u => u.id.includes('nova.davis'));
  if (novaDavisIndex !== -1) {
    users[novaDavisIndex].children = [
      ...generateBusinessDomains(),
      ...generateLocations(),
    ];
  }

  return [
    {
      id: 'User',
      label: 'User',
      totalChildren: 8857,
      metadata: {
        objectCount: 8857,
        size: '1.191 GB',
      },
      children: users,
    },
  ];
}

/**
 * Generate deep nested tree for testing
 */
export function generateDeepTree(depth = 5, breadth = 5) {
  function createNode(level, index) {
    const node = {
      id: `node-${level}-${index}`,
      label: `Level ${level} - Node ${index}`,
      totalChildren: level < depth ? breadth : 0,
      metadata: {
        objectCount: level < depth ? breadth : 0,
      },
    };

    if (level < depth) {
      node.children = Array.from({ length: breadth }, (_, i) => 
        createNode(level + 1, i)
      );
    }

    return node;
  }

  return Array.from({ length: breadth }, (_, i) => createNode(0, i));
}

/**
 * Generate large dataset for performance testing
 */
export function generateLargeTree(nodeCount = 1000) {
  return Array.from({ length: nodeCount }, (_, i) => ({
    id: `node-${i}`,
    label: `Node ${i}`,
    totalChildren: Math.floor(Math.random() * 100),
    metadata: {
      objectCount: Math.floor(Math.random() * 1000),
    },
  }));
}

