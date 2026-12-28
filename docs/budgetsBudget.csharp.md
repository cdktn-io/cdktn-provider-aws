# `budgetsBudget` Submodule <a name="`budgetsBudget` Submodule" id="@cdktn/provider-aws.budgetsBudget"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### BudgetsBudget <a name="BudgetsBudget" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget | aws_budgets_budget}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudget(Construct Scope, string Id, BudgetsBudgetConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig">BudgetsBudgetConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig">BudgetsBudgetConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putAutoAdjustData">PutAutoAdjustData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostFilter">PutCostFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes">PutCostTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression">PutFilterExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putNotification">PutNotification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putPlannedLimit">PutPlannedLimit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAccountId">ResetAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAutoAdjustData">ResetAutoAdjustData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetBillingViewArn">ResetBillingViewArn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostFilter">ResetCostFilter</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostTypes">ResetCostTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetFilterExpression">ResetFilterExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetId">ResetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitAmount">ResetLimitAmount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitUnit">ResetLimitUnit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetMetrics">ResetMetrics</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNamePrefix">ResetNamePrefix</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNotification">ResetNotification</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetPlannedLimit">ResetPlannedLimit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTags">ResetTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTagsAll">ResetTagsAll</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodEnd">ResetTimePeriodEnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodStart">ResetTimePeriodStart</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutAutoAdjustData` <a name="PutAutoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putAutoAdjustData"></a>

```csharp
private void PutAutoAdjustData(BudgetsBudgetAutoAdjustData Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putAutoAdjustData.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

---

##### `PutCostFilter` <a name="PutCostFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostFilter"></a>

```csharp
private void PutCostFilter(IResolvable|BudgetsBudgetCostFilter[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostFilter.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>[]

---

##### `PutCostTypes` <a name="PutCostTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes"></a>

```csharp
private void PutCostTypes(BudgetsBudgetCostTypes Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putCostTypes.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

---

##### `PutFilterExpression` <a name="PutFilterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression"></a>

```csharp
private void PutFilterExpression(BudgetsBudgetFilterExpression Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putFilterExpression.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

---

##### `PutNotification` <a name="PutNotification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putNotification"></a>

```csharp
private void PutNotification(IResolvable|BudgetsBudgetNotification[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putNotification.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>[]

---

##### `PutPlannedLimit` <a name="PutPlannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putPlannedLimit"></a>

```csharp
private void PutPlannedLimit(IResolvable|BudgetsBudgetPlannedLimit[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.putPlannedLimit.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>[]

---

##### `ResetAccountId` <a name="ResetAccountId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAccountId"></a>

```csharp
private void ResetAccountId()
```

##### `ResetAutoAdjustData` <a name="ResetAutoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetAutoAdjustData"></a>

```csharp
private void ResetAutoAdjustData()
```

##### `ResetBillingViewArn` <a name="ResetBillingViewArn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetBillingViewArn"></a>

```csharp
private void ResetBillingViewArn()
```

##### `ResetCostFilter` <a name="ResetCostFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostFilter"></a>

```csharp
private void ResetCostFilter()
```

##### `ResetCostTypes` <a name="ResetCostTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetCostTypes"></a>

```csharp
private void ResetCostTypes()
```

##### `ResetFilterExpression` <a name="ResetFilterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetFilterExpression"></a>

```csharp
private void ResetFilterExpression()
```

##### `ResetId` <a name="ResetId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetId"></a>

```csharp
private void ResetId()
```

##### `ResetLimitAmount` <a name="ResetLimitAmount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitAmount"></a>

```csharp
private void ResetLimitAmount()
```

##### `ResetLimitUnit` <a name="ResetLimitUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetLimitUnit"></a>

```csharp
private void ResetLimitUnit()
```

##### `ResetMetrics` <a name="ResetMetrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetMetrics"></a>

```csharp
private void ResetMetrics()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetName"></a>

```csharp
private void ResetName()
```

##### `ResetNamePrefix` <a name="ResetNamePrefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNamePrefix"></a>

```csharp
private void ResetNamePrefix()
```

##### `ResetNotification` <a name="ResetNotification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetNotification"></a>

```csharp
private void ResetNotification()
```

##### `ResetPlannedLimit` <a name="ResetPlannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetPlannedLimit"></a>

```csharp
private void ResetPlannedLimit()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTags"></a>

```csharp
private void ResetTags()
```

##### `ResetTagsAll` <a name="ResetTagsAll" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTagsAll"></a>

```csharp
private void ResetTagsAll()
```

##### `ResetTimePeriodEnd` <a name="ResetTimePeriodEnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodEnd"></a>

```csharp
private void ResetTimePeriodEnd()
```

##### `ResetTimePeriodStart` <a name="ResetTimePeriodStart" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.resetTimePeriodStart"></a>

```csharp
private void ResetTimePeriodStart()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a BudgetsBudget resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Aws;

BudgetsBudget.IsConstruct(object X);
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Aws;

BudgetsBudget.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Aws;

BudgetsBudget.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Aws;

BudgetsBudget.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a BudgetsBudget resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the BudgetsBudget to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing BudgetsBudget that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the BudgetsBudget to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.arn">Arn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustData">AutoAdjustData</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference">BudgetsBudgetAutoAdjustDataOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilter">CostFilter</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList">BudgetsBudgetCostFilterList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypes">CostTypes</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference">BudgetsBudgetCostTypesOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpression">FilterExpression</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference">BudgetsBudgetFilterExpressionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notification">Notification</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList">BudgetsBudgetNotificationList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimit">PlannedLimit</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList">BudgetsBudgetPlannedLimitList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountIdInput">AccountIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustDataInput">AutoAdjustDataInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArnInput">BillingViewArnInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetTypeInput">BudgetTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilterInput">CostFilterInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypesInput">CostTypesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpressionInput">FilterExpressionInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.idInput">IdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmountInput">LimitAmountInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnitInput">LimitUnitInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metricsInput">MetricsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefixInput">NamePrefixInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notificationInput">NotificationInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimitInput">PlannedLimitInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAllInput">TagsAllInput</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsInput">TagsInput</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEndInput">TimePeriodEndInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStartInput">TimePeriodStartInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnitInput">TimeUnitInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountId">AccountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArn">BillingViewArn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetType">BudgetType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmount">LimitAmount</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnit">LimitUnit</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metrics">Metrics</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefix">NamePrefix</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tags">Tags</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAll">TagsAll</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEnd">TimePeriodEnd</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStart">TimePeriodStart</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnit">TimeUnit</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.arn"></a>

```csharp
public string Arn { get; }
```

- *Type:* string

---

##### `AutoAdjustData`<sup>Required</sup> <a name="AutoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustData"></a>

```csharp
public BudgetsBudgetAutoAdjustDataOutputReference AutoAdjustData { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference">BudgetsBudgetAutoAdjustDataOutputReference</a>

---

##### `CostFilter`<sup>Required</sup> <a name="CostFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilter"></a>

```csharp
public BudgetsBudgetCostFilterList CostFilter { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList">BudgetsBudgetCostFilterList</a>

---

##### `CostTypes`<sup>Required</sup> <a name="CostTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypes"></a>

```csharp
public BudgetsBudgetCostTypesOutputReference CostTypes { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference">BudgetsBudgetCostTypesOutputReference</a>

---

##### `FilterExpression`<sup>Required</sup> <a name="FilterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpression"></a>

```csharp
public BudgetsBudgetFilterExpressionOutputReference FilterExpression { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference">BudgetsBudgetFilterExpressionOutputReference</a>

---

##### `Notification`<sup>Required</sup> <a name="Notification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notification"></a>

```csharp
public BudgetsBudgetNotificationList Notification { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList">BudgetsBudgetNotificationList</a>

---

##### `PlannedLimit`<sup>Required</sup> <a name="PlannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimit"></a>

```csharp
public BudgetsBudgetPlannedLimitList PlannedLimit { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList">BudgetsBudgetPlannedLimitList</a>

---

##### `AccountIdInput`<sup>Optional</sup> <a name="AccountIdInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountIdInput"></a>

```csharp
public string AccountIdInput { get; }
```

- *Type:* string

---

##### `AutoAdjustDataInput`<sup>Optional</sup> <a name="AutoAdjustDataInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.autoAdjustDataInput"></a>

```csharp
public BudgetsBudgetAutoAdjustData AutoAdjustDataInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

---

##### `BillingViewArnInput`<sup>Optional</sup> <a name="BillingViewArnInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArnInput"></a>

```csharp
public string BillingViewArnInput { get; }
```

- *Type:* string

---

##### `BudgetTypeInput`<sup>Optional</sup> <a name="BudgetTypeInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetTypeInput"></a>

```csharp
public string BudgetTypeInput { get; }
```

- *Type:* string

---

##### `CostFilterInput`<sup>Optional</sup> <a name="CostFilterInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costFilterInput"></a>

```csharp
public IResolvable|BudgetsBudgetCostFilter[] CostFilterInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>[]

---

##### `CostTypesInput`<sup>Optional</sup> <a name="CostTypesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.costTypesInput"></a>

```csharp
public BudgetsBudgetCostTypes CostTypesInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

---

##### `FilterExpressionInput`<sup>Optional</sup> <a name="FilterExpressionInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.filterExpressionInput"></a>

```csharp
public BudgetsBudgetFilterExpression FilterExpressionInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.idInput"></a>

```csharp
public string IdInput { get; }
```

- *Type:* string

---

##### `LimitAmountInput`<sup>Optional</sup> <a name="LimitAmountInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmountInput"></a>

```csharp
public string LimitAmountInput { get; }
```

- *Type:* string

---

##### `LimitUnitInput`<sup>Optional</sup> <a name="LimitUnitInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnitInput"></a>

```csharp
public string LimitUnitInput { get; }
```

- *Type:* string

---

##### `MetricsInput`<sup>Optional</sup> <a name="MetricsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metricsInput"></a>

```csharp
public string[] MetricsInput { get; }
```

- *Type:* string[]

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `NamePrefixInput`<sup>Optional</sup> <a name="NamePrefixInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefixInput"></a>

```csharp
public string NamePrefixInput { get; }
```

- *Type:* string

---

##### `NotificationInput`<sup>Optional</sup> <a name="NotificationInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.notificationInput"></a>

```csharp
public IResolvable|BudgetsBudgetNotification[] NotificationInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>[]

---

##### `PlannedLimitInput`<sup>Optional</sup> <a name="PlannedLimitInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.plannedLimitInput"></a>

```csharp
public IResolvable|BudgetsBudgetPlannedLimit[] PlannedLimitInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>[]

---

##### `TagsAllInput`<sup>Optional</sup> <a name="TagsAllInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAllInput"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> TagsAllInput { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsInput"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> TagsInput { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `TimePeriodEndInput`<sup>Optional</sup> <a name="TimePeriodEndInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEndInput"></a>

```csharp
public string TimePeriodEndInput { get; }
```

- *Type:* string

---

##### `TimePeriodStartInput`<sup>Optional</sup> <a name="TimePeriodStartInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStartInput"></a>

```csharp
public string TimePeriodStartInput { get; }
```

- *Type:* string

---

##### `TimeUnitInput`<sup>Optional</sup> <a name="TimeUnitInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnitInput"></a>

```csharp
public string TimeUnitInput { get; }
```

- *Type:* string

---

##### `AccountId`<sup>Required</sup> <a name="AccountId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.accountId"></a>

```csharp
public string AccountId { get; }
```

- *Type:* string

---

##### `BillingViewArn`<sup>Required</sup> <a name="BillingViewArn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.billingViewArn"></a>

```csharp
public string BillingViewArn { get; }
```

- *Type:* string

---

##### `BudgetType`<sup>Required</sup> <a name="BudgetType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.budgetType"></a>

```csharp
public string BudgetType { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `LimitAmount`<sup>Required</sup> <a name="LimitAmount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitAmount"></a>

```csharp
public string LimitAmount { get; }
```

- *Type:* string

---

##### `LimitUnit`<sup>Required</sup> <a name="LimitUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.limitUnit"></a>

```csharp
public string LimitUnit { get; }
```

- *Type:* string

---

##### `Metrics`<sup>Required</sup> <a name="Metrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.metrics"></a>

```csharp
public string[] Metrics { get; }
```

- *Type:* string[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `NamePrefix`<sup>Required</sup> <a name="NamePrefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.namePrefix"></a>

```csharp
public string NamePrefix { get; }
```

- *Type:* string

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tags"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Tags { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `TagsAll`<sup>Required</sup> <a name="TagsAll" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tagsAll"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> TagsAll { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

---

##### `TimePeriodEnd`<sup>Required</sup> <a name="TimePeriodEnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodEnd"></a>

```csharp
public string TimePeriodEnd { get; }
```

- *Type:* string

---

##### `TimePeriodStart`<sup>Required</sup> <a name="TimePeriodStart" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timePeriodStart"></a>

```csharp
public string TimePeriodStart { get; }
```

- *Type:* string

---

##### `TimeUnit`<sup>Required</sup> <a name="TimeUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.timeUnit"></a>

```csharp
public string TimeUnit { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudget.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### BudgetsBudgetAutoAdjustData <a name="BudgetsBudgetAutoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetAutoAdjustData {
    string AutoAdjustType,
    BudgetsBudgetAutoAdjustDataHistoricalOptions HistoricalOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.autoAdjustType">AutoAdjustType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_type \| BudgetsBudget#auto_adjust_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.historicalOptions">HistoricalOptions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a></code> | historical_options block. |

---

##### `AutoAdjustType`<sup>Required</sup> <a name="AutoAdjustType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.autoAdjustType"></a>

```csharp
public string AutoAdjustType { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_type | BudgetsBudget#auto_adjust_type}.

---

##### `HistoricalOptions`<sup>Optional</sup> <a name="HistoricalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData.property.historicalOptions"></a>

```csharp
public BudgetsBudgetAutoAdjustDataHistoricalOptions HistoricalOptions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

historical_options block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#historical_options | BudgetsBudget#historical_options}

---

### BudgetsBudgetAutoAdjustDataHistoricalOptions <a name="BudgetsBudgetAutoAdjustDataHistoricalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetAutoAdjustDataHistoricalOptions {
    double BudgetAdjustmentPeriod
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions.property.budgetAdjustmentPeriod">BudgetAdjustmentPeriod</a></code> | <code>double</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_adjustment_period \| BudgetsBudget#budget_adjustment_period}. |

---

##### `BudgetAdjustmentPeriod`<sup>Required</sup> <a name="BudgetAdjustmentPeriod" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions.property.budgetAdjustmentPeriod"></a>

```csharp
public double BudgetAdjustmentPeriod { get; set; }
```

- *Type:* double

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_adjustment_period | BudgetsBudget#budget_adjustment_period}.

---

### BudgetsBudgetConfig <a name="BudgetsBudgetConfig" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string BudgetType,
    string TimeUnit,
    string AccountId = null,
    BudgetsBudgetAutoAdjustData AutoAdjustData = null,
    string BillingViewArn = null,
    IResolvable|BudgetsBudgetCostFilter[] CostFilter = null,
    BudgetsBudgetCostTypes CostTypes = null,
    BudgetsBudgetFilterExpression FilterExpression = null,
    string Id = null,
    string LimitAmount = null,
    string LimitUnit = null,
    string[] Metrics = null,
    string Name = null,
    string NamePrefix = null,
    IResolvable|BudgetsBudgetNotification[] Notification = null,
    IResolvable|BudgetsBudgetPlannedLimit[] PlannedLimit = null,
    System.Collections.Generic.IDictionary<string, string> Tags = null,
    System.Collections.Generic.IDictionary<string, string> TagsAll = null,
    string TimePeriodEnd = null,
    string TimePeriodStart = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.budgetType">BudgetType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type \| BudgetsBudget#budget_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timeUnit">TimeUnit</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit \| BudgetsBudget#time_unit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.accountId">AccountId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id \| BudgetsBudget#account_id}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.autoAdjustData">AutoAdjustData</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | auto_adjust_data block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.billingViewArn">BillingViewArn</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn \| BudgetsBudget#billing_view_arn}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costFilter">CostFilter</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>[]</code> | cost_filter block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costTypes">CostTypes</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | cost_types block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.filterExpression">FilterExpression</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | filter_expression block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.id">Id</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id \| BudgetsBudget#id}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitAmount">LimitAmount</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount \| BudgetsBudget#limit_amount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitUnit">LimitUnit</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit \| BudgetsBudget#limit_unit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.metrics">Metrics</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics \| BudgetsBudget#metrics}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.name">Name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name \| BudgetsBudget#name}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.namePrefix">NamePrefix</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix \| BudgetsBudget#name_prefix}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.notification">Notification</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>[]</code> | notification block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.plannedLimit">PlannedLimit</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>[]</code> | planned_limit block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tags">Tags</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags \| BudgetsBudget#tags}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tagsAll">TagsAll</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all \| BudgetsBudget#tags_all}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodEnd">TimePeriodEnd</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end \| BudgetsBudget#time_period_end}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodStart">TimePeriodStart</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start \| BudgetsBudget#time_period_start}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `BudgetType`<sup>Required</sup> <a name="BudgetType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.budgetType"></a>

```csharp
public string BudgetType { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#budget_type | BudgetsBudget#budget_type}.

---

##### `TimeUnit`<sup>Required</sup> <a name="TimeUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timeUnit"></a>

```csharp
public string TimeUnit { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_unit | BudgetsBudget#time_unit}.

---

##### `AccountId`<sup>Optional</sup> <a name="AccountId" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.accountId"></a>

```csharp
public string AccountId { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#account_id | BudgetsBudget#account_id}.

---

##### `AutoAdjustData`<sup>Optional</sup> <a name="AutoAdjustData" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.autoAdjustData"></a>

```csharp
public BudgetsBudgetAutoAdjustData AutoAdjustData { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

auto_adjust_data block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#auto_adjust_data | BudgetsBudget#auto_adjust_data}

---

##### `BillingViewArn`<sup>Optional</sup> <a name="BillingViewArn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.billingViewArn"></a>

```csharp
public string BillingViewArn { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#billing_view_arn | BudgetsBudget#billing_view_arn}.

---

##### `CostFilter`<sup>Optional</sup> <a name="CostFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costFilter"></a>

```csharp
public IResolvable|BudgetsBudgetCostFilter[] CostFilter { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>[]

cost_filter block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_filter | BudgetsBudget#cost_filter}

---

##### `CostTypes`<sup>Optional</sup> <a name="CostTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.costTypes"></a>

```csharp
public BudgetsBudgetCostTypes CostTypes { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

cost_types block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_types | BudgetsBudget#cost_types}

---

##### `FilterExpression`<sup>Optional</sup> <a name="FilterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.filterExpression"></a>

```csharp
public BudgetsBudgetFilterExpression FilterExpression { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

filter_expression block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#filter_expression | BudgetsBudget#filter_expression}

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.id"></a>

```csharp
public string Id { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#id | BudgetsBudget#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `LimitAmount`<sup>Optional</sup> <a name="LimitAmount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitAmount"></a>

```csharp
public string LimitAmount { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_amount | BudgetsBudget#limit_amount}.

---

##### `LimitUnit`<sup>Optional</sup> <a name="LimitUnit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.limitUnit"></a>

```csharp
public string LimitUnit { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#limit_unit | BudgetsBudget#limit_unit}.

---

##### `Metrics`<sup>Optional</sup> <a name="Metrics" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.metrics"></a>

```csharp
public string[] Metrics { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#metrics | BudgetsBudget#metrics}.

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name | BudgetsBudget#name}.

---

##### `NamePrefix`<sup>Optional</sup> <a name="NamePrefix" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.namePrefix"></a>

```csharp
public string NamePrefix { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name_prefix | BudgetsBudget#name_prefix}.

---

##### `Notification`<sup>Optional</sup> <a name="Notification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.notification"></a>

```csharp
public IResolvable|BudgetsBudgetNotification[] Notification { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>[]

notification block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification | BudgetsBudget#notification}

---

##### `PlannedLimit`<sup>Optional</sup> <a name="PlannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.plannedLimit"></a>

```csharp
public IResolvable|BudgetsBudgetPlannedLimit[] PlannedLimit { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>[]

planned_limit block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#planned_limit | BudgetsBudget#planned_limit}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tags"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Tags { get; set; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}.

---

##### `TagsAll`<sup>Optional</sup> <a name="TagsAll" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.tagsAll"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> TagsAll { get; set; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags_all | BudgetsBudget#tags_all}.

---

##### `TimePeriodEnd`<sup>Optional</sup> <a name="TimePeriodEnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodEnd"></a>

```csharp
public string TimePeriodEnd { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_end | BudgetsBudget#time_period_end}.

---

##### `TimePeriodStart`<sup>Optional</sup> <a name="TimePeriodStart" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetConfig.property.timePeriodStart"></a>

```csharp
public string TimePeriodStart { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#time_period_start | BudgetsBudget#time_period_start}.

---

### BudgetsBudgetCostFilter <a name="BudgetsBudgetCostFilter" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetCostFilter {
    string Name,
    string[] Values
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.name">Name</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name \| BudgetsBudget#name}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.name"></a>

```csharp
public string Name { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#name | BudgetsBudget#name}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetCostTypes <a name="BudgetsBudgetCostTypes" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetCostTypes {
    bool|IResolvable IncludeCredit = null,
    bool|IResolvable IncludeDiscount = null,
    bool|IResolvable IncludeOtherSubscription = null,
    bool|IResolvable IncludeRecurring = null,
    bool|IResolvable IncludeRefund = null,
    bool|IResolvable IncludeSubscription = null,
    bool|IResolvable IncludeSupport = null,
    bool|IResolvable IncludeTax = null,
    bool|IResolvable IncludeUpfront = null,
    bool|IResolvable UseAmortized = null,
    bool|IResolvable UseBlended = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeCredit">IncludeCredit</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_credit \| BudgetsBudget#include_credit}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeDiscount">IncludeDiscount</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_discount \| BudgetsBudget#include_discount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeOtherSubscription">IncludeOtherSubscription</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_other_subscription \| BudgetsBudget#include_other_subscription}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRecurring">IncludeRecurring</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_recurring \| BudgetsBudget#include_recurring}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRefund">IncludeRefund</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_refund \| BudgetsBudget#include_refund}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSubscription">IncludeSubscription</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_subscription \| BudgetsBudget#include_subscription}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSupport">IncludeSupport</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_support \| BudgetsBudget#include_support}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeTax">IncludeTax</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_tax \| BudgetsBudget#include_tax}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeUpfront">IncludeUpfront</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_upfront \| BudgetsBudget#include_upfront}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useAmortized">UseAmortized</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_amortized \| BudgetsBudget#use_amortized}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useBlended">UseBlended</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_blended \| BudgetsBudget#use_blended}. |

---

##### `IncludeCredit`<sup>Optional</sup> <a name="IncludeCredit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeCredit"></a>

```csharp
public bool|IResolvable IncludeCredit { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_credit | BudgetsBudget#include_credit}.

---

##### `IncludeDiscount`<sup>Optional</sup> <a name="IncludeDiscount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeDiscount"></a>

```csharp
public bool|IResolvable IncludeDiscount { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_discount | BudgetsBudget#include_discount}.

---

##### `IncludeOtherSubscription`<sup>Optional</sup> <a name="IncludeOtherSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeOtherSubscription"></a>

```csharp
public bool|IResolvable IncludeOtherSubscription { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_other_subscription | BudgetsBudget#include_other_subscription}.

---

##### `IncludeRecurring`<sup>Optional</sup> <a name="IncludeRecurring" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRecurring"></a>

```csharp
public bool|IResolvable IncludeRecurring { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_recurring | BudgetsBudget#include_recurring}.

---

##### `IncludeRefund`<sup>Optional</sup> <a name="IncludeRefund" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeRefund"></a>

```csharp
public bool|IResolvable IncludeRefund { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_refund | BudgetsBudget#include_refund}.

---

##### `IncludeSubscription`<sup>Optional</sup> <a name="IncludeSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSubscription"></a>

```csharp
public bool|IResolvable IncludeSubscription { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_subscription | BudgetsBudget#include_subscription}.

---

##### `IncludeSupport`<sup>Optional</sup> <a name="IncludeSupport" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeSupport"></a>

```csharp
public bool|IResolvable IncludeSupport { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_support | BudgetsBudget#include_support}.

---

##### `IncludeTax`<sup>Optional</sup> <a name="IncludeTax" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeTax"></a>

```csharp
public bool|IResolvable IncludeTax { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_tax | BudgetsBudget#include_tax}.

---

##### `IncludeUpfront`<sup>Optional</sup> <a name="IncludeUpfront" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.includeUpfront"></a>

```csharp
public bool|IResolvable IncludeUpfront { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#include_upfront | BudgetsBudget#include_upfront}.

---

##### `UseAmortized`<sup>Optional</sup> <a name="UseAmortized" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useAmortized"></a>

```csharp
public bool|IResolvable UseAmortized { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_amortized | BudgetsBudget#use_amortized}.

---

##### `UseBlended`<sup>Optional</sup> <a name="UseBlended" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes.property.useBlended"></a>

```csharp
public bool|IResolvable UseBlended { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#use_blended | BudgetsBudget#use_blended}.

---

### BudgetsBudgetFilterExpression <a name="BudgetsBudgetFilterExpression" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpression {
    IResolvable|BudgetsBudgetFilterExpressionAnd[] And = null,
    BudgetsBudgetFilterExpressionCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionNot Not = null,
    IResolvable|BudgetsBudgetFilterExpressionOr[] Or = null,
    BudgetsBudgetFilterExpressionTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.and">And</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>[]</code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.not">Not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.or">Or</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>[]</code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a></code> | tags block. |

---

##### `And`<sup>Optional</sup> <a name="And" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.and"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionAnd[] And { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>[]

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Not`<sup>Optional</sup> <a name="Not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.not"></a>

```csharp
public BudgetsBudgetFilterExpressionNot Not { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `Or`<sup>Optional</sup> <a name="Or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.or"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionOr[] Or { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>[]

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAnd <a name="BudgetsBudgetFilterExpressionAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAnd {
    IResolvable|BudgetsBudgetFilterExpressionAndAnd[] And = null,
    BudgetsBudgetFilterExpressionAndCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionAndDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionAndNot Not = null,
    IResolvable|BudgetsBudgetFilterExpressionAndOr[] Or = null,
    BudgetsBudgetFilterExpressionAndTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.and">And</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd">BudgetsBudgetFilterExpressionAndAnd</a>[]</code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories">BudgetsBudgetFilterExpressionAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions">BudgetsBudgetFilterExpressionAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.not">Not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot">BudgetsBudgetFilterExpressionAndNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.or">Or</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr">BudgetsBudgetFilterExpressionAndOr</a>[]</code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags">BudgetsBudgetFilterExpressionAndTags</a></code> | tags block. |

---

##### `And`<sup>Optional</sup> <a name="And" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.and"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionAndAnd[] And { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd">BudgetsBudgetFilterExpressionAndAnd</a>[]

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionAndCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories">BudgetsBudgetFilterExpressionAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionAndDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions">BudgetsBudgetFilterExpressionAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Not`<sup>Optional</sup> <a name="Not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.not"></a>

```csharp
public BudgetsBudgetFilterExpressionAndNot Not { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot">BudgetsBudgetFilterExpressionAndNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `Or`<sup>Optional</sup> <a name="Or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.or"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionAndOr[] Or { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr">BudgetsBudgetFilterExpressionAndOr</a>[]

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionAndTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags">BudgetsBudgetFilterExpressionAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndAnd <a name="BudgetsBudgetFilterExpressionAndAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndAnd {
    BudgetsBudgetFilterExpressionAndAndCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionAndAndDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionAndAndTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories">BudgetsBudgetFilterExpressionAndAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions">BudgetsBudgetFilterExpressionAndAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags">BudgetsBudgetFilterExpressionAndAndTags</a></code> | tags block. |

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionAndAndCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories">BudgetsBudgetFilterExpressionAndAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionAndAndDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions">BudgetsBudgetFilterExpressionAndAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAnd.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionAndAndTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags">BudgetsBudgetFilterExpressionAndAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndAndCostCategories <a name="BudgetsBudgetFilterExpressionAndAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndAndCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndAndDimensions <a name="BudgetsBudgetFilterExpressionAndAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndAndDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndAndTags <a name="BudgetsBudgetFilterExpressionAndAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndAndTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndAndTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndCostCategories <a name="BudgetsBudgetFilterExpressionAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndDimensions <a name="BudgetsBudgetFilterExpressionAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndNot <a name="BudgetsBudgetFilterExpressionAndNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndNot {
    BudgetsBudgetFilterExpressionAndNotCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionAndNotDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionAndNotTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories">BudgetsBudgetFilterExpressionAndNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions">BudgetsBudgetFilterExpressionAndNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags">BudgetsBudgetFilterExpressionAndNotTags</a></code> | tags block. |

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionAndNotCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories">BudgetsBudgetFilterExpressionAndNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionAndNotDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions">BudgetsBudgetFilterExpressionAndNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNot.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionAndNotTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags">BudgetsBudgetFilterExpressionAndNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndNotCostCategories <a name="BudgetsBudgetFilterExpressionAndNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndNotCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndNotDimensions <a name="BudgetsBudgetFilterExpressionAndNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndNotDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndNotTags <a name="BudgetsBudgetFilterExpressionAndNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndNotTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndNotTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndOr <a name="BudgetsBudgetFilterExpressionAndOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndOr {
    BudgetsBudgetFilterExpressionAndOrCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionAndOrDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionAndOrTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories">BudgetsBudgetFilterExpressionAndOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions">BudgetsBudgetFilterExpressionAndOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags">BudgetsBudgetFilterExpressionAndOrTags</a></code> | tags block. |

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionAndOrCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories">BudgetsBudgetFilterExpressionAndOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionAndOrDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions">BudgetsBudgetFilterExpressionAndOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOr.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionAndOrTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags">BudgetsBudgetFilterExpressionAndOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionAndOrCostCategories <a name="BudgetsBudgetFilterExpressionAndOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndOrCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndOrDimensions <a name="BudgetsBudgetFilterExpressionAndOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndOrDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionAndOrTags <a name="BudgetsBudgetFilterExpressionAndOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndOrTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndOrTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionAndTags <a name="BudgetsBudgetFilterExpressionAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionAndTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAndTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionCostCategories <a name="BudgetsBudgetFilterExpressionCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionDimensions <a name="BudgetsBudgetFilterExpressionDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNot <a name="BudgetsBudgetFilterExpressionNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNot {
    IResolvable|BudgetsBudgetFilterExpressionNotAnd[] And = null,
    BudgetsBudgetFilterExpressionNotCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionNotDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionNotNot Not = null,
    IResolvable|BudgetsBudgetFilterExpressionNotOr[] Or = null,
    BudgetsBudgetFilterExpressionNotTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.and">And</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>[]</code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.not">Not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.or">Or</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>[]</code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a></code> | tags block. |

---

##### `And`<sup>Optional</sup> <a name="And" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.and"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionNotAnd[] And { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>[]

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionNotCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionNotDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Not`<sup>Optional</sup> <a name="Not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.not"></a>

```csharp
public BudgetsBudgetFilterExpressionNotNot Not { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `Or`<sup>Optional</sup> <a name="Or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.or"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionNotOr[] Or { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>[]

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionNotTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotAnd <a name="BudgetsBudgetFilterExpressionNotAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotAnd {
    BudgetsBudgetFilterExpressionNotAndCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionNotAndDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionNotAndTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories">BudgetsBudgetFilterExpressionNotAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions">BudgetsBudgetFilterExpressionNotAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags">BudgetsBudgetFilterExpressionNotAndTags</a></code> | tags block. |

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionNotAndCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories">BudgetsBudgetFilterExpressionNotAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionNotAndDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions">BudgetsBudgetFilterExpressionNotAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionNotAndTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags">BudgetsBudgetFilterExpressionNotAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotAndCostCategories <a name="BudgetsBudgetFilterExpressionNotAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotAndCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotAndDimensions <a name="BudgetsBudgetFilterExpressionNotAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotAndDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotAndTags <a name="BudgetsBudgetFilterExpressionNotAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotAndTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAndTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotCostCategories <a name="BudgetsBudgetFilterExpressionNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotDimensions <a name="BudgetsBudgetFilterExpressionNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotNot <a name="BudgetsBudgetFilterExpressionNotNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotNot {
    BudgetsBudgetFilterExpressionNotNotCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionNotNotDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionNotNotTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories">BudgetsBudgetFilterExpressionNotNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions">BudgetsBudgetFilterExpressionNotNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags">BudgetsBudgetFilterExpressionNotNotTags</a></code> | tags block. |

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionNotNotCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories">BudgetsBudgetFilterExpressionNotNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionNotNotDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions">BudgetsBudgetFilterExpressionNotNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionNotNotTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags">BudgetsBudgetFilterExpressionNotNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotNotCostCategories <a name="BudgetsBudgetFilterExpressionNotNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotNotCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotNotDimensions <a name="BudgetsBudgetFilterExpressionNotNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotNotDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotNotTags <a name="BudgetsBudgetFilterExpressionNotNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotNotTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNotTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotOr <a name="BudgetsBudgetFilterExpressionNotOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotOr {
    BudgetsBudgetFilterExpressionNotOrCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionNotOrDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionNotOrTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories">BudgetsBudgetFilterExpressionNotOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions">BudgetsBudgetFilterExpressionNotOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags">BudgetsBudgetFilterExpressionNotOrTags</a></code> | tags block. |

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionNotOrCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories">BudgetsBudgetFilterExpressionNotOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionNotOrDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions">BudgetsBudgetFilterExpressionNotOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionNotOrTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags">BudgetsBudgetFilterExpressionNotOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionNotOrCostCategories <a name="BudgetsBudgetFilterExpressionNotOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotOrCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotOrDimensions <a name="BudgetsBudgetFilterExpressionNotOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotOrDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionNotOrTags <a name="BudgetsBudgetFilterExpressionNotOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotOrTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOrTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionNotTags <a name="BudgetsBudgetFilterExpressionNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOr <a name="BudgetsBudgetFilterExpressionOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOr {
    IResolvable|BudgetsBudgetFilterExpressionOrAnd[] And = null,
    BudgetsBudgetFilterExpressionOrCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionOrDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionOrNot Not = null,
    IResolvable|BudgetsBudgetFilterExpressionOrOr[] Or = null,
    BudgetsBudgetFilterExpressionOrTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.and">And</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>[]</code> | and block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.not">Not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a></code> | not block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.or">Or</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>[]</code> | or block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a></code> | tags block. |

---

##### `And`<sup>Optional</sup> <a name="And" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.and"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionOrAnd[] And { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>[]

and block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#and | BudgetsBudget#and}

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionOrCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionOrDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Not`<sup>Optional</sup> <a name="Not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.not"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNot Not { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

not block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#not | BudgetsBudget#not}

---

##### `Or`<sup>Optional</sup> <a name="Or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.or"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionOrOr[] Or { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>[]

or block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#or | BudgetsBudget#or}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionOrTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrAnd <a name="BudgetsBudgetFilterExpressionOrAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrAnd {
    BudgetsBudgetFilterExpressionOrAndCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionOrAndDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionOrAndTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories">BudgetsBudgetFilterExpressionOrAndCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions">BudgetsBudgetFilterExpressionOrAndDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags">BudgetsBudgetFilterExpressionOrAndTags</a></code> | tags block. |

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionOrAndCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories">BudgetsBudgetFilterExpressionOrAndCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionOrAndDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions">BudgetsBudgetFilterExpressionOrAndDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionOrAndTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags">BudgetsBudgetFilterExpressionOrAndTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrAndCostCategories <a name="BudgetsBudgetFilterExpressionOrAndCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrAndCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrAndDimensions <a name="BudgetsBudgetFilterExpressionOrAndDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrAndDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrAndTags <a name="BudgetsBudgetFilterExpressionOrAndTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrAndTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAndTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrCostCategories <a name="BudgetsBudgetFilterExpressionOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrDimensions <a name="BudgetsBudgetFilterExpressionOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrNot <a name="BudgetsBudgetFilterExpressionOrNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrNot {
    BudgetsBudgetFilterExpressionOrNotCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionOrNotDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionOrNotTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a></code> | tags block. |

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNotCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNotDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNotTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrNotCostCategories <a name="BudgetsBudgetFilterExpressionOrNotCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrNotCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrNotDimensions <a name="BudgetsBudgetFilterExpressionOrNotDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrNotDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrNotTags <a name="BudgetsBudgetFilterExpressionOrNotTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrNotTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrOr <a name="BudgetsBudgetFilterExpressionOrOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrOr {
    BudgetsBudgetFilterExpressionOrOrCostCategories CostCategories = null,
    BudgetsBudgetFilterExpressionOrOrDimensions Dimensions = null,
    BudgetsBudgetFilterExpressionOrOrTags Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a></code> | cost_categories block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a></code> | dimensions block. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a></code> | tags block. |

---

##### `CostCategories`<sup>Optional</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionOrOrCostCategories CostCategories { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a>

cost_categories block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#cost_categories | BudgetsBudget#cost_categories}

---

##### `Dimensions`<sup>Optional</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionOrOrDimensions Dimensions { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a>

dimensions block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#dimensions | BudgetsBudget#dimensions}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionOrOrTags Tags { get; set; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a>

tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#tags | BudgetsBudget#tags}

---

### BudgetsBudgetFilterExpressionOrOrCostCategories <a name="BudgetsBudgetFilterExpressionOrOrCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrOrCostCategories {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrOrDimensions <a name="BudgetsBudgetFilterExpressionOrOrDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrOrDimensions {
    string Key,
    string[] Values,
    string[] MatchOptions = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

### BudgetsBudgetFilterExpressionOrOrTags <a name="BudgetsBudgetFilterExpressionOrOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrOrTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionOrTags <a name="BudgetsBudgetFilterExpressionOrTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetFilterExpressionTags <a name="BudgetsBudgetFilterExpressionTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionTags {
    string Key = null,
    string[] MatchOptions = null,
    string[] Values = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.key">Key</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key \| BudgetsBudget#key}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options \| BudgetsBudget#match_options}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.values">Values</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values \| BudgetsBudget#values}. |

---

##### `Key`<sup>Optional</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#key | BudgetsBudget#key}.

---

##### `MatchOptions`<sup>Optional</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#match_options | BudgetsBudget#match_options}.

---

##### `Values`<sup>Optional</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags.property.values"></a>

```csharp
public string[] Values { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#values | BudgetsBudget#values}.

---

### BudgetsBudgetNotification <a name="BudgetsBudgetNotification" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetNotification {
    string ComparisonOperator,
    string NotificationType,
    double Threshold,
    string ThresholdType,
    string[] SubscriberEmailAddresses = null,
    string[] SubscriberSnsTopicArns = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.comparisonOperator">ComparisonOperator</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#comparison_operator \| BudgetsBudget#comparison_operator}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.notificationType">NotificationType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification_type \| BudgetsBudget#notification_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.threshold">Threshold</a></code> | <code>double</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold \| BudgetsBudget#threshold}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.thresholdType">ThresholdType</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold_type \| BudgetsBudget#threshold_type}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberEmailAddresses">SubscriberEmailAddresses</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_email_addresses \| BudgetsBudget#subscriber_email_addresses}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberSnsTopicArns">SubscriberSnsTopicArns</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_sns_topic_arns \| BudgetsBudget#subscriber_sns_topic_arns}. |

---

##### `ComparisonOperator`<sup>Required</sup> <a name="ComparisonOperator" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.comparisonOperator"></a>

```csharp
public string ComparisonOperator { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#comparison_operator | BudgetsBudget#comparison_operator}.

---

##### `NotificationType`<sup>Required</sup> <a name="NotificationType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.notificationType"></a>

```csharp
public string NotificationType { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#notification_type | BudgetsBudget#notification_type}.

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.threshold"></a>

```csharp
public double Threshold { get; set; }
```

- *Type:* double

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold | BudgetsBudget#threshold}.

---

##### `ThresholdType`<sup>Required</sup> <a name="ThresholdType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.thresholdType"></a>

```csharp
public string ThresholdType { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#threshold_type | BudgetsBudget#threshold_type}.

---

##### `SubscriberEmailAddresses`<sup>Optional</sup> <a name="SubscriberEmailAddresses" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberEmailAddresses"></a>

```csharp
public string[] SubscriberEmailAddresses { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_email_addresses | BudgetsBudget#subscriber_email_addresses}.

---

##### `SubscriberSnsTopicArns`<sup>Optional</sup> <a name="SubscriberSnsTopicArns" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification.property.subscriberSnsTopicArns"></a>

```csharp
public string[] SubscriberSnsTopicArns { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#subscriber_sns_topic_arns | BudgetsBudget#subscriber_sns_topic_arns}.

---

### BudgetsBudgetPlannedLimit <a name="BudgetsBudgetPlannedLimit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetPlannedLimit {
    string Amount,
    string StartTime,
    string Unit
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.amount">Amount</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#amount \| BudgetsBudget#amount}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.startTime">StartTime</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#start_time \| BudgetsBudget#start_time}. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.unit">Unit</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#unit \| BudgetsBudget#unit}. |

---

##### `Amount`<sup>Required</sup> <a name="Amount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.amount"></a>

```csharp
public string Amount { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#amount | BudgetsBudget#amount}.

---

##### `StartTime`<sup>Required</sup> <a name="StartTime" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.startTime"></a>

```csharp
public string StartTime { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#start_time | BudgetsBudget#start_time}.

---

##### `Unit`<sup>Required</sup> <a name="Unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit.property.unit"></a>

```csharp
public string Unit { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/budgets_budget#unit | BudgetsBudget#unit}.

---

## Classes <a name="Classes" id="Classes"></a>

### BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference <a name="BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.lookbackAvailablePeriods">LookbackAvailablePeriods</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriodInput">BudgetAdjustmentPeriodInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriod">BudgetAdjustmentPeriod</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `LookbackAvailablePeriods`<sup>Required</sup> <a name="LookbackAvailablePeriods" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.lookbackAvailablePeriods"></a>

```csharp
public double LookbackAvailablePeriods { get; }
```

- *Type:* double

---

##### `BudgetAdjustmentPeriodInput`<sup>Optional</sup> <a name="BudgetAdjustmentPeriodInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriodInput"></a>

```csharp
public double BudgetAdjustmentPeriodInput { get; }
```

- *Type:* double

---

##### `BudgetAdjustmentPeriod`<sup>Required</sup> <a name="BudgetAdjustmentPeriod" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.budgetAdjustmentPeriod"></a>

```csharp
public double BudgetAdjustmentPeriod { get; }
```

- *Type:* double

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference.property.internalValue"></a>

```csharp
public BudgetsBudgetAutoAdjustDataHistoricalOptions InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

---


### BudgetsBudgetAutoAdjustDataOutputReference <a name="BudgetsBudgetAutoAdjustDataOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetAutoAdjustDataOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.putHistoricalOptions">PutHistoricalOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resetHistoricalOptions">ResetHistoricalOptions</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutHistoricalOptions` <a name="PutHistoricalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.putHistoricalOptions"></a>

```csharp
private void PutHistoricalOptions(BudgetsBudgetAutoAdjustDataHistoricalOptions Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.putHistoricalOptions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

---

##### `ResetHistoricalOptions` <a name="ResetHistoricalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.resetHistoricalOptions"></a>

```csharp
private void ResetHistoricalOptions()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptions">HistoricalOptions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference">BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.lastAutoAdjustTime">LastAutoAdjustTime</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustTypeInput">AutoAdjustTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptionsInput">HistoricalOptionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustType">AutoAdjustType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `HistoricalOptions`<sup>Required</sup> <a name="HistoricalOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptions"></a>

```csharp
public BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference HistoricalOptions { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference">BudgetsBudgetAutoAdjustDataHistoricalOptionsOutputReference</a>

---

##### `LastAutoAdjustTime`<sup>Required</sup> <a name="LastAutoAdjustTime" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.lastAutoAdjustTime"></a>

```csharp
public string LastAutoAdjustTime { get; }
```

- *Type:* string

---

##### `AutoAdjustTypeInput`<sup>Optional</sup> <a name="AutoAdjustTypeInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustTypeInput"></a>

```csharp
public string AutoAdjustTypeInput { get; }
```

- *Type:* string

---

##### `HistoricalOptionsInput`<sup>Optional</sup> <a name="HistoricalOptionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.historicalOptionsInput"></a>

```csharp
public BudgetsBudgetAutoAdjustDataHistoricalOptions HistoricalOptionsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataHistoricalOptions">BudgetsBudgetAutoAdjustDataHistoricalOptions</a>

---

##### `AutoAdjustType`<sup>Required</sup> <a name="AutoAdjustType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.autoAdjustType"></a>

```csharp
public string AutoAdjustType { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustDataOutputReference.property.internalValue"></a>

```csharp
public BudgetsBudgetAutoAdjustData InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetAutoAdjustData">BudgetsBudgetAutoAdjustData</a>

---


### BudgetsBudgetCostFilterList <a name="BudgetsBudgetCostFilterList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetCostFilterList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.get"></a>

```csharp
private BudgetsBudgetCostFilterOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterList.property.internalValue"></a>

```csharp
public IResolvable|BudgetsBudgetCostFilter[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>[]

---


### BudgetsBudgetCostFilterOutputReference <a name="BudgetsBudgetCostFilterOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetCostFilterOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.nameInput">NameInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.valuesInput">ValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.values">Values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.nameInput"></a>

```csharp
public string NameInput { get; }
```

- *Type:* string

---

##### `ValuesInput`<sup>Optional</sup> <a name="ValuesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.valuesInput"></a>

```csharp
public string[] ValuesInput { get; }
```

- *Type:* string[]

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.values"></a>

```csharp
public string[] Values { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilterOutputReference.property.internalValue"></a>

```csharp
public IResolvable|BudgetsBudgetCostFilter InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostFilter">BudgetsBudgetCostFilter</a>

---


### BudgetsBudgetCostTypesOutputReference <a name="BudgetsBudgetCostTypesOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetCostTypesOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeCredit">ResetIncludeCredit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeDiscount">ResetIncludeDiscount</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeOtherSubscription">ResetIncludeOtherSubscription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRecurring">ResetIncludeRecurring</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRefund">ResetIncludeRefund</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSubscription">ResetIncludeSubscription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSupport">ResetIncludeSupport</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeTax">ResetIncludeTax</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeUpfront">ResetIncludeUpfront</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseAmortized">ResetUseAmortized</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseBlended">ResetUseBlended</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetIncludeCredit` <a name="ResetIncludeCredit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeCredit"></a>

```csharp
private void ResetIncludeCredit()
```

##### `ResetIncludeDiscount` <a name="ResetIncludeDiscount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeDiscount"></a>

```csharp
private void ResetIncludeDiscount()
```

##### `ResetIncludeOtherSubscription` <a name="ResetIncludeOtherSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeOtherSubscription"></a>

```csharp
private void ResetIncludeOtherSubscription()
```

##### `ResetIncludeRecurring` <a name="ResetIncludeRecurring" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRecurring"></a>

```csharp
private void ResetIncludeRecurring()
```

##### `ResetIncludeRefund` <a name="ResetIncludeRefund" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeRefund"></a>

```csharp
private void ResetIncludeRefund()
```

##### `ResetIncludeSubscription` <a name="ResetIncludeSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSubscription"></a>

```csharp
private void ResetIncludeSubscription()
```

##### `ResetIncludeSupport` <a name="ResetIncludeSupport" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeSupport"></a>

```csharp
private void ResetIncludeSupport()
```

##### `ResetIncludeTax` <a name="ResetIncludeTax" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeTax"></a>

```csharp
private void ResetIncludeTax()
```

##### `ResetIncludeUpfront` <a name="ResetIncludeUpfront" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetIncludeUpfront"></a>

```csharp
private void ResetIncludeUpfront()
```

##### `ResetUseAmortized` <a name="ResetUseAmortized" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseAmortized"></a>

```csharp
private void ResetUseAmortized()
```

##### `ResetUseBlended` <a name="ResetUseBlended" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.resetUseBlended"></a>

```csharp
private void ResetUseBlended()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCreditInput">IncludeCreditInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscountInput">IncludeDiscountInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscriptionInput">IncludeOtherSubscriptionInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurringInput">IncludeRecurringInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefundInput">IncludeRefundInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscriptionInput">IncludeSubscriptionInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupportInput">IncludeSupportInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTaxInput">IncludeTaxInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfrontInput">IncludeUpfrontInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortizedInput">UseAmortizedInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlendedInput">UseBlendedInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCredit">IncludeCredit</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscount">IncludeDiscount</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscription">IncludeOtherSubscription</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurring">IncludeRecurring</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefund">IncludeRefund</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscription">IncludeSubscription</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupport">IncludeSupport</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTax">IncludeTax</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfront">IncludeUpfront</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortized">UseAmortized</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlended">UseBlended</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `IncludeCreditInput`<sup>Optional</sup> <a name="IncludeCreditInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCreditInput"></a>

```csharp
public bool|IResolvable IncludeCreditInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeDiscountInput`<sup>Optional</sup> <a name="IncludeDiscountInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscountInput"></a>

```csharp
public bool|IResolvable IncludeDiscountInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeOtherSubscriptionInput`<sup>Optional</sup> <a name="IncludeOtherSubscriptionInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscriptionInput"></a>

```csharp
public bool|IResolvable IncludeOtherSubscriptionInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeRecurringInput`<sup>Optional</sup> <a name="IncludeRecurringInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurringInput"></a>

```csharp
public bool|IResolvable IncludeRecurringInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeRefundInput`<sup>Optional</sup> <a name="IncludeRefundInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefundInput"></a>

```csharp
public bool|IResolvable IncludeRefundInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeSubscriptionInput`<sup>Optional</sup> <a name="IncludeSubscriptionInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscriptionInput"></a>

```csharp
public bool|IResolvable IncludeSubscriptionInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeSupportInput`<sup>Optional</sup> <a name="IncludeSupportInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupportInput"></a>

```csharp
public bool|IResolvable IncludeSupportInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeTaxInput`<sup>Optional</sup> <a name="IncludeTaxInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTaxInput"></a>

```csharp
public bool|IResolvable IncludeTaxInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeUpfrontInput`<sup>Optional</sup> <a name="IncludeUpfrontInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfrontInput"></a>

```csharp
public bool|IResolvable IncludeUpfrontInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `UseAmortizedInput`<sup>Optional</sup> <a name="UseAmortizedInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortizedInput"></a>

```csharp
public bool|IResolvable UseAmortizedInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `UseBlendedInput`<sup>Optional</sup> <a name="UseBlendedInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlendedInput"></a>

```csharp
public bool|IResolvable UseBlendedInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeCredit`<sup>Required</sup> <a name="IncludeCredit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeCredit"></a>

```csharp
public bool|IResolvable IncludeCredit { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeDiscount`<sup>Required</sup> <a name="IncludeDiscount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeDiscount"></a>

```csharp
public bool|IResolvable IncludeDiscount { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeOtherSubscription`<sup>Required</sup> <a name="IncludeOtherSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeOtherSubscription"></a>

```csharp
public bool|IResolvable IncludeOtherSubscription { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeRecurring`<sup>Required</sup> <a name="IncludeRecurring" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRecurring"></a>

```csharp
public bool|IResolvable IncludeRecurring { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeRefund`<sup>Required</sup> <a name="IncludeRefund" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeRefund"></a>

```csharp
public bool|IResolvable IncludeRefund { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeSubscription`<sup>Required</sup> <a name="IncludeSubscription" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSubscription"></a>

```csharp
public bool|IResolvable IncludeSubscription { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeSupport`<sup>Required</sup> <a name="IncludeSupport" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeSupport"></a>

```csharp
public bool|IResolvable IncludeSupport { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeTax`<sup>Required</sup> <a name="IncludeTax" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeTax"></a>

```csharp
public bool|IResolvable IncludeTax { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `IncludeUpfront`<sup>Required</sup> <a name="IncludeUpfront" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.includeUpfront"></a>

```csharp
public bool|IResolvable IncludeUpfront { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `UseAmortized`<sup>Required</sup> <a name="UseAmortized" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useAmortized"></a>

```csharp
public bool|IResolvable UseAmortized { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `UseBlended`<sup>Required</sup> <a name="UseBlended" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.useBlended"></a>

```csharp
public bool|IResolvable UseBlended { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypesOutputReference.property.internalValue"></a>

```csharp
public BudgetsBudgetCostTypes InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetCostTypes">BudgetsBudgetCostTypes</a>

---


### BudgetsBudgetFilterExpressionDimensionsOutputReference <a name="BudgetsBudgetFilterExpressionDimensionsOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionDimensionsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resetMatchOptions">ResetMatchOptions</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMatchOptions` <a name="ResetMatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.resetMatchOptions"></a>

```csharp
private void ResetMatchOptions()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptionsInput">MatchOptionsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.valuesInput">ValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.values">Values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `MatchOptionsInput`<sup>Optional</sup> <a name="MatchOptionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptionsInput"></a>

```csharp
public string[] MatchOptionsInput { get; }
```

- *Type:* string[]

---

##### `ValuesInput`<sup>Optional</sup> <a name="ValuesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.valuesInput"></a>

```csharp
public string[] ValuesInput { get; }
```

- *Type:* string[]

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `MatchOptions`<sup>Required</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; }
```

- *Type:* string[]

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.values"></a>

```csharp
public string[] Values { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference.property.internalValue"></a>

```csharp
public BudgetsBudgetFilterExpressionDimensions InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

---


### BudgetsBudgetFilterExpressionNotOutputReference <a name="BudgetsBudgetFilterExpressionNotOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionNotOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putAnd">PutAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories">PutCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions">PutDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot">PutNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putOr">PutOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetAnd">ResetAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetCostCategories">ResetCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetDimensions">ResetDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetNot">ResetNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetOr">ResetOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAnd` <a name="PutAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putAnd"></a>

```csharp
private void PutAnd(IResolvable|BudgetsBudgetFilterExpressionNotAnd[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putAnd.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>[]

---

##### `PutCostCategories` <a name="PutCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories"></a>

```csharp
private void PutCostCategories(BudgetsBudgetFilterExpressionNotCostCategories Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putCostCategories.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a>

---

##### `PutDimensions` <a name="PutDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions"></a>

```csharp
private void PutDimensions(BudgetsBudgetFilterExpressionNotDimensions Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putDimensions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a>

---

##### `PutNot` <a name="PutNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot"></a>

```csharp
private void PutNot(BudgetsBudgetFilterExpressionNotNot Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putNot.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a>

---

##### `PutOr` <a name="PutOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putOr"></a>

```csharp
private void PutOr(IResolvable|BudgetsBudgetFilterExpressionNotOr[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putOr.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>[]

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags"></a>

```csharp
private void PutTags(BudgetsBudgetFilterExpressionNotTags Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a>

---

##### `ResetAnd` <a name="ResetAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetAnd"></a>

```csharp
private void ResetAnd()
```

##### `ResetCostCategories` <a name="ResetCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetCostCategories"></a>

```csharp
private void ResetCostCategories()
```

##### `ResetDimensions` <a name="ResetDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetDimensions"></a>

```csharp
private void ResetDimensions()
```

##### `ResetNot` <a name="ResetNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetNot"></a>

```csharp
private void ResetNot()
```

##### `ResetOr` <a name="ResetOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetOr"></a>

```csharp
private void ResetOr()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.resetTags"></a>

```csharp
private void ResetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.and">And</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.not">Not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.or">Or</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.andInput">AndInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategoriesInput">CostCategoriesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensionsInput">DimensionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.notInput">NotInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.orInput">OrInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tagsInput">TagsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `And`<sup>Required</sup> <a name="And" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.and"></a>

```csharp
public BudgetsBudgetFilterExpressionOrOrList And { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `CostCategories`<sup>Required</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionTagsOutputReference CostCategories { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `Dimensions`<sup>Required</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionDimensionsOutputReference Dimensions { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `Not`<sup>Required</sup> <a name="Not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.not"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNotOutputReference Not { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a>

---

##### `Or`<sup>Required</sup> <a name="Or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.or"></a>

```csharp
public BudgetsBudgetFilterExpressionOrOrList Or { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionTagsOutputReference Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `AndInput`<sup>Optional</sup> <a name="AndInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.andInput"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionNotAnd[] AndInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotAnd">BudgetsBudgetFilterExpressionNotAnd</a>[]

---

##### `CostCategoriesInput`<sup>Optional</sup> <a name="CostCategoriesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.costCategoriesInput"></a>

```csharp
public BudgetsBudgetFilterExpressionNotCostCategories CostCategoriesInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotCostCategories">BudgetsBudgetFilterExpressionNotCostCategories</a>

---

##### `DimensionsInput`<sup>Optional</sup> <a name="DimensionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.dimensionsInput"></a>

```csharp
public BudgetsBudgetFilterExpressionNotDimensions DimensionsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotDimensions">BudgetsBudgetFilterExpressionNotDimensions</a>

---

##### `NotInput`<sup>Optional</sup> <a name="NotInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.notInput"></a>

```csharp
public BudgetsBudgetFilterExpressionNotNot NotInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotNot">BudgetsBudgetFilterExpressionNotNot</a>

---

##### `OrInput`<sup>Optional</sup> <a name="OrInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.orInput"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionNotOr[] OrInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOr">BudgetsBudgetFilterExpressionNotOr</a>[]

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.tagsInput"></a>

```csharp
public BudgetsBudgetFilterExpressionNotTags TagsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotTags">BudgetsBudgetFilterExpressionNotTags</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference.property.internalValue"></a>

```csharp
public BudgetsBudgetFilterExpressionNot InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

---


### BudgetsBudgetFilterExpressionOrList <a name="BudgetsBudgetFilterExpressionOrList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.get"></a>

```csharp
private BudgetsBudgetFilterExpressionOrOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList.property.internalValue"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionOr[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>[]

---


### BudgetsBudgetFilterExpressionOrNotOutputReference <a name="BudgetsBudgetFilterExpressionOrNotOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrNotOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories">PutCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions">PutDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetCostCategories">ResetCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetDimensions">ResetDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCostCategories` <a name="PutCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories"></a>

```csharp
private void PutCostCategories(BudgetsBudgetFilterExpressionOrNotCostCategories Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putCostCategories.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a>

---

##### `PutDimensions` <a name="PutDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions"></a>

```csharp
private void PutDimensions(BudgetsBudgetFilterExpressionOrNotDimensions Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putDimensions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags"></a>

```csharp
private void PutTags(BudgetsBudgetFilterExpressionOrNotTags Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a>

---

##### `ResetCostCategories` <a name="ResetCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetCostCategories"></a>

```csharp
private void ResetCostCategories()
```

##### `ResetDimensions` <a name="ResetDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetDimensions"></a>

```csharp
private void ResetDimensions()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.resetTags"></a>

```csharp
private void ResetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategoriesInput">CostCategoriesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensionsInput">DimensionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tagsInput">TagsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CostCategories`<sup>Required</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionTagsOutputReference CostCategories { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `Dimensions`<sup>Required</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionDimensionsOutputReference Dimensions { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionTagsOutputReference Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `CostCategoriesInput`<sup>Optional</sup> <a name="CostCategoriesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.costCategoriesInput"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNotCostCategories CostCategoriesInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotCostCategories">BudgetsBudgetFilterExpressionOrNotCostCategories</a>

---

##### `DimensionsInput`<sup>Optional</sup> <a name="DimensionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.dimensionsInput"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNotDimensions DimensionsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotDimensions">BudgetsBudgetFilterExpressionOrNotDimensions</a>

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.tagsInput"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNotTags TagsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotTags">BudgetsBudgetFilterExpressionOrNotTags</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference.property.internalValue"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNot InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

---


### BudgetsBudgetFilterExpressionOrOrList <a name="BudgetsBudgetFilterExpressionOrOrList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrOrList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.get"></a>

```csharp
private BudgetsBudgetFilterExpressionOrOrOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList.property.internalValue"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionOrOr[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>[]

---


### BudgetsBudgetFilterExpressionOrOrOutputReference <a name="BudgetsBudgetFilterExpressionOrOrOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrOrOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories">PutCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions">PutDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetCostCategories">ResetCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetDimensions">ResetDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCostCategories` <a name="PutCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories"></a>

```csharp
private void PutCostCategories(BudgetsBudgetFilterExpressionOrOrCostCategories Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putCostCategories.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a>

---

##### `PutDimensions` <a name="PutDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions"></a>

```csharp
private void PutDimensions(BudgetsBudgetFilterExpressionOrOrDimensions Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putDimensions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a>

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags"></a>

```csharp
private void PutTags(BudgetsBudgetFilterExpressionOrOrTags Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a>

---

##### `ResetCostCategories` <a name="ResetCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetCostCategories"></a>

```csharp
private void ResetCostCategories()
```

##### `ResetDimensions` <a name="ResetDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetDimensions"></a>

```csharp
private void ResetDimensions()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.resetTags"></a>

```csharp
private void ResetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategoriesInput">CostCategoriesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensionsInput">DimensionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tagsInput">TagsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `CostCategories`<sup>Required</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionTagsOutputReference CostCategories { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `Dimensions`<sup>Required</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionDimensionsOutputReference Dimensions { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionTagsOutputReference Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `CostCategoriesInput`<sup>Optional</sup> <a name="CostCategoriesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.costCategoriesInput"></a>

```csharp
public BudgetsBudgetFilterExpressionOrOrCostCategories CostCategoriesInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrCostCategories">BudgetsBudgetFilterExpressionOrOrCostCategories</a>

---

##### `DimensionsInput`<sup>Optional</sup> <a name="DimensionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.dimensionsInput"></a>

```csharp
public BudgetsBudgetFilterExpressionOrOrDimensions DimensionsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrDimensions">BudgetsBudgetFilterExpressionOrOrDimensions</a>

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.tagsInput"></a>

```csharp
public BudgetsBudgetFilterExpressionOrOrTags TagsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrTags">BudgetsBudgetFilterExpressionOrOrTags</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrOutputReference.property.internalValue"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionOrOr InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>

---


### BudgetsBudgetFilterExpressionOrOutputReference <a name="BudgetsBudgetFilterExpressionOrOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOrOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putAnd">PutAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories">PutCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions">PutDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot">PutNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putOr">PutOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetAnd">ResetAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetCostCategories">ResetCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetDimensions">ResetDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetNot">ResetNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetOr">ResetOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAnd` <a name="PutAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putAnd"></a>

```csharp
private void PutAnd(IResolvable|BudgetsBudgetFilterExpressionOrAnd[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putAnd.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>[]

---

##### `PutCostCategories` <a name="PutCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories"></a>

```csharp
private void PutCostCategories(BudgetsBudgetFilterExpressionOrCostCategories Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putCostCategories.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a>

---

##### `PutDimensions` <a name="PutDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions"></a>

```csharp
private void PutDimensions(BudgetsBudgetFilterExpressionOrDimensions Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putDimensions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a>

---

##### `PutNot` <a name="PutNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot"></a>

```csharp
private void PutNot(BudgetsBudgetFilterExpressionOrNot Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putNot.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

---

##### `PutOr` <a name="PutOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putOr"></a>

```csharp
private void PutOr(IResolvable|BudgetsBudgetFilterExpressionOrOr[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putOr.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>[]

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags"></a>

```csharp
private void PutTags(BudgetsBudgetFilterExpressionOrTags Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a>

---

##### `ResetAnd` <a name="ResetAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetAnd"></a>

```csharp
private void ResetAnd()
```

##### `ResetCostCategories` <a name="ResetCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetCostCategories"></a>

```csharp
private void ResetCostCategories()
```

##### `ResetDimensions` <a name="ResetDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetDimensions"></a>

```csharp
private void ResetDimensions()
```

##### `ResetNot` <a name="ResetNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetNot"></a>

```csharp
private void ResetNot()
```

##### `ResetOr` <a name="ResetOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetOr"></a>

```csharp
private void ResetOr()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.resetTags"></a>

```csharp
private void ResetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.and">And</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.not">Not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.or">Or</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.andInput">AndInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategoriesInput">CostCategoriesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensionsInput">DimensionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.notInput">NotInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.orInput">OrInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tagsInput">TagsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `And`<sup>Required</sup> <a name="And" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.and"></a>

```csharp
public BudgetsBudgetFilterExpressionOrOrList And { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `CostCategories`<sup>Required</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionTagsOutputReference CostCategories { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `Dimensions`<sup>Required</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionDimensionsOutputReference Dimensions { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `Not`<sup>Required</sup> <a name="Not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.not"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNotOutputReference Not { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNotOutputReference">BudgetsBudgetFilterExpressionOrNotOutputReference</a>

---

##### `Or`<sup>Required</sup> <a name="Or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.or"></a>

```csharp
public BudgetsBudgetFilterExpressionOrOrList Or { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOrList">BudgetsBudgetFilterExpressionOrOrList</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionTagsOutputReference Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `AndInput`<sup>Optional</sup> <a name="AndInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.andInput"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionOrAnd[] AndInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrAnd">BudgetsBudgetFilterExpressionOrAnd</a>[]

---

##### `CostCategoriesInput`<sup>Optional</sup> <a name="CostCategoriesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.costCategoriesInput"></a>

```csharp
public BudgetsBudgetFilterExpressionOrCostCategories CostCategoriesInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrCostCategories">BudgetsBudgetFilterExpressionOrCostCategories</a>

---

##### `DimensionsInput`<sup>Optional</sup> <a name="DimensionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.dimensionsInput"></a>

```csharp
public BudgetsBudgetFilterExpressionOrDimensions DimensionsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrDimensions">BudgetsBudgetFilterExpressionOrDimensions</a>

---

##### `NotInput`<sup>Optional</sup> <a name="NotInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.notInput"></a>

```csharp
public BudgetsBudgetFilterExpressionOrNot NotInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrNot">BudgetsBudgetFilterExpressionOrNot</a>

---

##### `OrInput`<sup>Optional</sup> <a name="OrInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.orInput"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionOrOr[] OrInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOr">BudgetsBudgetFilterExpressionOrOr</a>[]

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.tagsInput"></a>

```csharp
public BudgetsBudgetFilterExpressionOrTags TagsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrTags">BudgetsBudgetFilterExpressionOrTags</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrOutputReference.property.internalValue"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionOr InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>

---


### BudgetsBudgetFilterExpressionOutputReference <a name="BudgetsBudgetFilterExpressionOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putAnd">PutAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories">PutCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions">PutDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot">PutNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putOr">PutOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags">PutTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetAnd">ResetAnd</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetCostCategories">ResetCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetDimensions">ResetDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetNot">ResetNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetOr">ResetOr</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetTags">ResetTags</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutAnd` <a name="PutAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putAnd"></a>

```csharp
private void PutAnd(IResolvable|BudgetsBudgetFilterExpressionAnd[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putAnd.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>[]

---

##### `PutCostCategories` <a name="PutCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories"></a>

```csharp
private void PutCostCategories(BudgetsBudgetFilterExpressionCostCategories Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putCostCategories.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a>

---

##### `PutDimensions` <a name="PutDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions"></a>

```csharp
private void PutDimensions(BudgetsBudgetFilterExpressionDimensions Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putDimensions.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

---

##### `PutNot` <a name="PutNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot"></a>

```csharp
private void PutNot(BudgetsBudgetFilterExpressionNot Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putNot.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

---

##### `PutOr` <a name="PutOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putOr"></a>

```csharp
private void PutOr(IResolvable|BudgetsBudgetFilterExpressionOr[] Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putOr.parameter.value"></a>

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>[]

---

##### `PutTags` <a name="PutTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags"></a>

```csharp
private void PutTags(BudgetsBudgetFilterExpressionTags Value)
```

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.putTags.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

---

##### `ResetAnd` <a name="ResetAnd" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetAnd"></a>

```csharp
private void ResetAnd()
```

##### `ResetCostCategories` <a name="ResetCostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetCostCategories"></a>

```csharp
private void ResetCostCategories()
```

##### `ResetDimensions` <a name="ResetDimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetDimensions"></a>

```csharp
private void ResetDimensions()
```

##### `ResetNot` <a name="ResetNot" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetNot"></a>

```csharp
private void ResetNot()
```

##### `ResetOr` <a name="ResetOr" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetOr"></a>

```csharp
private void ResetOr()
```

##### `ResetTags` <a name="ResetTags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.resetTags"></a>

```csharp
private void ResetTags()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.and">And</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategories">CostCategories</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensions">Dimensions</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.not">Not</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference">BudgetsBudgetFilterExpressionNotOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.or">Or</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tags">Tags</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.andInput">AndInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategoriesInput">CostCategoriesInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensionsInput">DimensionsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.notInput">NotInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.orInput">OrInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tagsInput">TagsInput</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `And`<sup>Required</sup> <a name="And" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.and"></a>

```csharp
public BudgetsBudgetFilterExpressionOrList And { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a>

---

##### `CostCategories`<sup>Required</sup> <a name="CostCategories" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategories"></a>

```csharp
public BudgetsBudgetFilterExpressionTagsOutputReference CostCategories { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `Dimensions`<sup>Required</sup> <a name="Dimensions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensions"></a>

```csharp
public BudgetsBudgetFilterExpressionDimensionsOutputReference Dimensions { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensionsOutputReference">BudgetsBudgetFilterExpressionDimensionsOutputReference</a>

---

##### `Not`<sup>Required</sup> <a name="Not" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.not"></a>

```csharp
public BudgetsBudgetFilterExpressionNotOutputReference Not { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNotOutputReference">BudgetsBudgetFilterExpressionNotOutputReference</a>

---

##### `Or`<sup>Required</sup> <a name="Or" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.or"></a>

```csharp
public BudgetsBudgetFilterExpressionOrList Or { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOrList">BudgetsBudgetFilterExpressionOrList</a>

---

##### `Tags`<sup>Required</sup> <a name="Tags" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tags"></a>

```csharp
public BudgetsBudgetFilterExpressionTagsOutputReference Tags { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference">BudgetsBudgetFilterExpressionTagsOutputReference</a>

---

##### `AndInput`<sup>Optional</sup> <a name="AndInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.andInput"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionAnd[] AndInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionAnd">BudgetsBudgetFilterExpressionAnd</a>[]

---

##### `CostCategoriesInput`<sup>Optional</sup> <a name="CostCategoriesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.costCategoriesInput"></a>

```csharp
public BudgetsBudgetFilterExpressionCostCategories CostCategoriesInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionCostCategories">BudgetsBudgetFilterExpressionCostCategories</a>

---

##### `DimensionsInput`<sup>Optional</sup> <a name="DimensionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.dimensionsInput"></a>

```csharp
public BudgetsBudgetFilterExpressionDimensions DimensionsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionDimensions">BudgetsBudgetFilterExpressionDimensions</a>

---

##### `NotInput`<sup>Optional</sup> <a name="NotInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.notInput"></a>

```csharp
public BudgetsBudgetFilterExpressionNot NotInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionNot">BudgetsBudgetFilterExpressionNot</a>

---

##### `OrInput`<sup>Optional</sup> <a name="OrInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.orInput"></a>

```csharp
public IResolvable|BudgetsBudgetFilterExpressionOr[] OrInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOr">BudgetsBudgetFilterExpressionOr</a>[]

---

##### `TagsInput`<sup>Optional</sup> <a name="TagsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.tagsInput"></a>

```csharp
public BudgetsBudgetFilterExpressionTags TagsInput { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionOutputReference.property.internalValue"></a>

```csharp
public BudgetsBudgetFilterExpression InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpression">BudgetsBudgetFilterExpression</a>

---


### BudgetsBudgetFilterExpressionTagsOutputReference <a name="BudgetsBudgetFilterExpressionTagsOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetFilterExpressionTagsOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetKey">ResetKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetMatchOptions">ResetMatchOptions</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetValues">ResetValues</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetKey` <a name="ResetKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetKey"></a>

```csharp
private void ResetKey()
```

##### `ResetMatchOptions` <a name="ResetMatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetMatchOptions"></a>

```csharp
private void ResetMatchOptions()
```

##### `ResetValues` <a name="ResetValues" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.resetValues"></a>

```csharp
private void ResetValues()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptionsInput">MatchOptionsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.valuesInput">ValuesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptions">MatchOptions</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.values">Values</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `MatchOptionsInput`<sup>Optional</sup> <a name="MatchOptionsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptionsInput"></a>

```csharp
public string[] MatchOptionsInput { get; }
```

- *Type:* string[]

---

##### `ValuesInput`<sup>Optional</sup> <a name="ValuesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.valuesInput"></a>

```csharp
public string[] ValuesInput { get; }
```

- *Type:* string[]

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `MatchOptions`<sup>Required</sup> <a name="MatchOptions" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.matchOptions"></a>

```csharp
public string[] MatchOptions { get; }
```

- *Type:* string[]

---

##### `Values`<sup>Required</sup> <a name="Values" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.values"></a>

```csharp
public string[] Values { get; }
```

- *Type:* string[]

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTagsOutputReference.property.internalValue"></a>

```csharp
public BudgetsBudgetFilterExpressionTags InternalValue { get; }
```

- *Type:* <a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetFilterExpressionTags">BudgetsBudgetFilterExpressionTags</a>

---


### BudgetsBudgetNotificationList <a name="BudgetsBudgetNotificationList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetNotificationList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.get"></a>

```csharp
private BudgetsBudgetNotificationOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationList.property.internalValue"></a>

```csharp
public IResolvable|BudgetsBudgetNotification[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>[]

---


### BudgetsBudgetNotificationOutputReference <a name="BudgetsBudgetNotificationOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetNotificationOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberEmailAddresses">ResetSubscriberEmailAddresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberSnsTopicArns">ResetSubscriberSnsTopicArns</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetSubscriberEmailAddresses` <a name="ResetSubscriberEmailAddresses" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberEmailAddresses"></a>

```csharp
private void ResetSubscriberEmailAddresses()
```

##### `ResetSubscriberSnsTopicArns` <a name="ResetSubscriberSnsTopicArns" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.resetSubscriberSnsTopicArns"></a>

```csharp
private void ResetSubscriberSnsTopicArns()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperatorInput">ComparisonOperatorInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationTypeInput">NotificationTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddressesInput">SubscriberEmailAddressesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArnsInput">SubscriberSnsTopicArnsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdInput">ThresholdInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdTypeInput">ThresholdTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperator">ComparisonOperator</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationType">NotificationType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddresses">SubscriberEmailAddresses</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArns">SubscriberSnsTopicArns</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.threshold">Threshold</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdType">ThresholdType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `ComparisonOperatorInput`<sup>Optional</sup> <a name="ComparisonOperatorInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperatorInput"></a>

```csharp
public string ComparisonOperatorInput { get; }
```

- *Type:* string

---

##### `NotificationTypeInput`<sup>Optional</sup> <a name="NotificationTypeInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationTypeInput"></a>

```csharp
public string NotificationTypeInput { get; }
```

- *Type:* string

---

##### `SubscriberEmailAddressesInput`<sup>Optional</sup> <a name="SubscriberEmailAddressesInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddressesInput"></a>

```csharp
public string[] SubscriberEmailAddressesInput { get; }
```

- *Type:* string[]

---

##### `SubscriberSnsTopicArnsInput`<sup>Optional</sup> <a name="SubscriberSnsTopicArnsInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArnsInput"></a>

```csharp
public string[] SubscriberSnsTopicArnsInput { get; }
```

- *Type:* string[]

---

##### `ThresholdInput`<sup>Optional</sup> <a name="ThresholdInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdInput"></a>

```csharp
public double ThresholdInput { get; }
```

- *Type:* double

---

##### `ThresholdTypeInput`<sup>Optional</sup> <a name="ThresholdTypeInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdTypeInput"></a>

```csharp
public string ThresholdTypeInput { get; }
```

- *Type:* string

---

##### `ComparisonOperator`<sup>Required</sup> <a name="ComparisonOperator" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.comparisonOperator"></a>

```csharp
public string ComparisonOperator { get; }
```

- *Type:* string

---

##### `NotificationType`<sup>Required</sup> <a name="NotificationType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.notificationType"></a>

```csharp
public string NotificationType { get; }
```

- *Type:* string

---

##### `SubscriberEmailAddresses`<sup>Required</sup> <a name="SubscriberEmailAddresses" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberEmailAddresses"></a>

```csharp
public string[] SubscriberEmailAddresses { get; }
```

- *Type:* string[]

---

##### `SubscriberSnsTopicArns`<sup>Required</sup> <a name="SubscriberSnsTopicArns" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.subscriberSnsTopicArns"></a>

```csharp
public string[] SubscriberSnsTopicArns { get; }
```

- *Type:* string[]

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.threshold"></a>

```csharp
public double Threshold { get; }
```

- *Type:* double

---

##### `ThresholdType`<sup>Required</sup> <a name="ThresholdType" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.thresholdType"></a>

```csharp
public string ThresholdType { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotificationOutputReference.property.internalValue"></a>

```csharp
public IResolvable|BudgetsBudgetNotification InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetNotification">BudgetsBudgetNotification</a>

---


### BudgetsBudgetPlannedLimitList <a name="BudgetsBudgetPlannedLimitList" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList"></a>

- *Implements:* Io.Cdktn.ITerraformAddressable, Io.Cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetPlannedLimitList(IInterpolatingParent TerraformResource, string TerraformAttribute, bool WrapsSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.wrapsSet">WrapsSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `WrapsSet`<sup>Required</sup> <a name="WrapsSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.allWithMapKey"></a>

```csharp
private DynamicListTerraformIterator AllWithMapKey(string MapKeyAttributeName)
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `MapKeyAttributeName`<sup>Required</sup> <a name="MapKeyAttributeName" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.get"></a>

```csharp
private BudgetsBudgetPlannedLimitOutputReference Get(double Index)
```

###### `Index`<sup>Required</sup> <a name="Index" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.get.parameter.index"></a>

- *Type:* double

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>[]</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitList.property.internalValue"></a>

```csharp
public IResolvable|BudgetsBudgetPlannedLimit[] InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>[]

---


### BudgetsBudgetPlannedLimitOutputReference <a name="BudgetsBudgetPlannedLimitOutputReference" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference"></a>

- *Implements:* Io.Cdktn.IInterpolatingParent, Io.Cdktn.IResolvable, Io.Cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new BudgetsBudgetPlannedLimitOutputReference(IInterpolatingParent TerraformResource, string TerraformAttribute, double ComplexObjectIndex, bool ComplexObjectIsFromSet);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformResource">TerraformResource</a></code> | <code>Io.Cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformAttribute">TerraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIndex">ComplexObjectIndex</a></code> | <code>double</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIsFromSet">ComplexObjectIsFromSet</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `TerraformResource`<sup>Required</sup> <a name="TerraformResource" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* Io.Cdktn.IInterpolatingParent

The parent resource.

---

##### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `ComplexObjectIndex`<sup>Required</sup> <a name="ComplexObjectIndex" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* double

the index of this item in the list.

---

##### `ComplexObjectIsFromSet`<sup>Required</sup> <a name="ComplexObjectIsFromSet" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.computeFqn"></a>

```csharp
private string ComputeFqn()
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string Property)
```

###### `Property`<sup>Required</sup> <a name="Property" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.resolve"></a>

```csharp
private object Resolve(IResolveContext Context)
```

Produce the Token's value at resolution time.

###### `Context`<sup>Required</sup> <a name="Context" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.resolve.parameter._context"></a>

- *Type:* Io.Cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.toString"></a>

```csharp
private string ToString()
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.creationStack">CreationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amountInput">AmountInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTimeInput">StartTimeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unitInput">UnitInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amount">Amount</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTime">StartTime</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unit">Unit</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.internalValue">InternalValue</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.creationStack"></a>

```csharp
public string[] CreationStack { get; }
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `AmountInput`<sup>Optional</sup> <a name="AmountInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amountInput"></a>

```csharp
public string AmountInput { get; }
```

- *Type:* string

---

##### `StartTimeInput`<sup>Optional</sup> <a name="StartTimeInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTimeInput"></a>

```csharp
public string StartTimeInput { get; }
```

- *Type:* string

---

##### `UnitInput`<sup>Optional</sup> <a name="UnitInput" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unitInput"></a>

```csharp
public string UnitInput { get; }
```

- *Type:* string

---

##### `Amount`<sup>Required</sup> <a name="Amount" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.amount"></a>

```csharp
public string Amount { get; }
```

- *Type:* string

---

##### `StartTime`<sup>Required</sup> <a name="StartTime" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.startTime"></a>

```csharp
public string StartTime { get; }
```

- *Type:* string

---

##### `Unit`<sup>Required</sup> <a name="Unit" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.unit"></a>

```csharp
public string Unit { get; }
```

- *Type:* string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimitOutputReference.property.internalValue"></a>

```csharp
public IResolvable|BudgetsBudgetPlannedLimit InternalValue { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.budgetsBudget.BudgetsBudgetPlannedLimit">BudgetsBudgetPlannedLimit</a>

---



