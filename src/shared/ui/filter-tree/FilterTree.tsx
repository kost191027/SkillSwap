import React, { useState, useEffect } from 'react';
import { Checkbox, type CheckboxState } from '../checkbox';
import { Icon } from '../icons';
import { buildFilterTree } from './utils';
import styles from './FilterTree.module.scss';
import type { FilterTreeNode } from './types';

export interface FilterTreeProps {
  categoryUrl: string;
  skillsUrl: string;
  maxVisibleRoot?: number;
  onSelectionChange?: (selected: { categoryId?: number; subcategoryId?: number }[]) => void;
}

const FilterTree: React.FC<FilterTreeProps> = ({
  categoryUrl,
  skillsUrl,
  maxVisibleRoot = 5,
  onSelectionChange,
}) => {
  const [treeData, setTreeData] = useState<FilterTreeNode[]>([]);
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});
  const [showAll, setShowAll] = useState(false);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [indeterminateMap, setIndeterminateMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    Promise.all([
      fetch(categoryUrl).then((res) => res.json()),
      fetch(skillsUrl).then((res) => res.json()),
    ])
      .then(([categoryData, skillsData]) => {
        if (!categoryData?.categories || !skillsData?.skills) {
          throw new Error('Invalid response format: missing categories or skills');
        }
        const tree = buildFilterTree(categoryData.categories, skillsData.skills);
        setTreeData(tree);
      })
      .catch((err) => console.error('Failed to load filter data:', err));
  }, [categoryUrl, skillsUrl]);

  const findNodeById = (nodes: FilterTreeNode[], id: string): FilterTreeNode | null => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.children) {
        const found = findNodeById(node.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const handleCheckboxChange = (nodeId: string, newState: CheckboxState) => {
    const isChecked = newState === 'checked';

    setCheckedMap((prevChecked) => {
      // Начинаем с копии текущего состояния
      const newChecked = { ...prevChecked, [nodeId]: isChecked };
      const newIndeterminate = { ...indeterminateMap };

      // Сбрасываем indeterminate при явном выборе
      if (newState !== 'indeterminate') {
        delete newIndeterminate[nodeId];
      }

      const node = findNodeById(treeData, nodeId);
      if (!node) {
        setIndeterminateMap(newIndeterminate);
        return newChecked;
      }

      // Обновление детей, если это родитель
      if (node.children) {
        node.children.forEach((child) => {
          newChecked[child.id] = isChecked;
          delete newIndeterminate[child.id];
        });
      }

      // Обновление родителя, если это лист
      if (node.subcategoryId) {
        const parent = treeData.find((n) => n.categoryId === node.categoryId);
        if (parent?.children) {
          const children = parent.children;
          const allChecked = children.every((child) => newChecked[child.id]);
          const someChecked = children.some((child) => newChecked[child.id]);

          newChecked[parent.id] = allChecked;
          if (someChecked && !allChecked) {
            newIndeterminate[parent.id] = true;
          } else {
            delete newIndeterminate[parent.id];
          }
        }
      }

      setIndeterminateMap(newIndeterminate);

      // Формируем список выбранных
      const selected: { categoryId?: number; subcategoryId?: number }[] = [];
      Object.entries(newChecked).forEach(([id, checked]) => {
        if (checked) {
          const n = findNodeById(treeData, id);
          if (n) {
            if (n.subcategoryId) {
              selected.push({ categoryId: n.categoryId, subcategoryId: n.subcategoryId });
            } else {
              selected.push({ categoryId: n.categoryId });
            }
          }
        }
      });
      onSelectionChange?.(selected);

      return newChecked;
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleShowAll = () => {
    setShowAll((prev) => !prev);
  };

  const visibleRootNodes = showAll ? treeData : treeData.slice(0, maxVisibleRoot);

  const TreeNode: React.FC<{
    node: FilterTreeNode;
    expanded: boolean;
    checked: boolean;
    indeterminate: boolean;
    onToggleExpand?: () => void;
    onCheckboxChange: (id: string, state: CheckboxState) => void;
  }> = ({ node, expanded, checked, indeterminate, onToggleExpand, onCheckboxChange }) => {
    const checkboxState = indeterminate ? 'indeterminate' : checked ? 'checked' : 'empty';

    return (
      <div className={styles.node}>
        <Checkbox
          state={checkboxState}
          onChange={(newState) => onCheckboxChange(node.id, newState)}
          label={node.label}
          onToggleExpand={onToggleExpand}
          isExpanded={expanded}
        />
        {node.children && expanded && (
          <div className={styles.children}>
            {node.children.map((child) => (
              <TreeNode
                key={child.id}
                node={child}
                expanded={false}
                checked={checkedMap[child.id] || false}
                indeterminate={indeterminateMap[child.id] || false}
                onCheckboxChange={onCheckboxChange}
                onToggleExpand={undefined}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.filterTree}>
      <div className={styles.tree}>
        {visibleRootNodes.map((node) => (
          <TreeNode
            key={node.id}
            node={node}
            expanded={expandedMap[node.id] || false}
            checked={checkedMap[node.id] || false}
            indeterminate={indeterminateMap[node.id] || false}
            onToggleExpand={node.children ? () => toggleExpand(node.id) : undefined}
            onCheckboxChange={handleCheckboxChange}
          />
        ))}
        {treeData.length > maxVisibleRoot && (
          <button type='button' className={styles.toggleButton} onClick={toggleShowAll}>
            {showAll ? 'Свернуть' : 'Все категории'}
            <Icon name={showAll ? 'chevronUp' : 'chevronDown'} />
          </button>
        )}
      </div>
    </div>
  );
};

export { FilterTree };
export default FilterTree;
